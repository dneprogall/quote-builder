import assert from "node:assert/strict";
import { createHash, randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  lstatSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir, userInfo } from "node:os";
import { dirname, join, resolve } from "node:path";
import { runDisposable, verifyOwnership, verifyHome } from "./db-guard.mjs";

import { hostedTarget } from "./ci-policy.mjs";

const hash = (value) => createHash("sha256").update(value).digest("hex");
const fixture = resolve("tests/database");
const project = "qb18" + randomBytes(6).toString("hex");
const db = "supabase_db_" + project;
const migration = "20261222000100_probe.sql";

function replay({ socket, engine, hosted = false }) {
  function safeHome() {
    verifyHome(process.env.HOME, userInfo().homedir, existsSync, (path) => {
      assert.ok(lstatSync(path).isDirectory());
      return readdirSync(path, { withFileTypes: true });
    });
  }
  safeHome();
  const sock = socket.slice("unix://".length);
  assert.ok(lstatSync(sock).isSocket(), "Missing local Docker socket");
  let master;
  if (hosted) {
    assert.equal(process.platform, "linux");
    assert.equal(process.arch, "x64");
    assert.equal(userInfo().username, "runner");
  } else {
    const profile = dirname(sock);
    const config = readFileSync(join(profile, "colima.yaml"), "utf8");
    for (const setting of [
      "mounts: null",
      "portForwarder: none",
      "  address: false",
      "forwardAgent: false",
    ]) {
      assert.ok(config.split("\n").includes(setting), "Unsafe Colima profile");
    }
    master = join(profile, "../_lima/colima-qb18/ssh.sock");
    assert.ok(lstatSync(master).isSocket(), "Missing qb18 control socket");
  }
  const root = mkdtempSync(join(tmpdir(), "qb-replay-"));
  const dir = join(root, "supabase");
  const env = {
    PATH: process.env.PATH,
    HOME: process.env.HOME,
    DOCKER_CONFIG: join(root, "docker"),
    XDG_CONFIG_HOME: join(root, "config"),
    DOCKER_HOST: socket,
    CI: "true",
    SUPABASE_TELEMETRY_DISABLED: "true",
    DO_NOT_TRACK: "1",
  };
  function exec(command, ...args) {
    const result = spawnSync(command, args, {
      cwd: root,
      env,
      encoding: "utf8",
      timeout: 300000,
      maxBuffer: 8 * 1024 * 1024,
    });
    if (result.error) throw result.error;
    if (result.status !== 0) {
      // Never forward connection strings or generated local keys.
      const reason = result.stderr.match(
        /ECONNREFUSED|permission denied|connection refused|not running|timed out|unknown flag|already exists|invalid config|failed to pull/i,
      );
      throw new Error(
        [command, args[0], args[1], "exit", result.status, reason?.[0]].join(
          " ",
        ),
      );
    }
    return result.stdout;
  }
  function tunnel(action) {
    if (hosted) return;
    exec(
      "ssh",
      "-F",
      "/dev/null",
      "-S",
      master,
      "-O",
      action,
      "-L",
      "127.0.0.1:58482:127.0.0.1:58482",
      "127.0.0.1",
    );
  }
  const docker = (...args) => exec("docker", ...args).trim();
  const cli = (...args) => exec("supabase", ...args);
  const inside = (...args) => exec("docker", "exec", db, ...args);
  const sql = (query) =>
    inside(
      "psql",
      "-X",
      "-qAt",
      "-v",
      "ON_ERROR_STOP=1",
      "-U",
      "postgres",
      "-d",
      "postgres",
      "-c",
      query,
    ).trim();
  function machine() {
    if (hosted) {
      assert.deepEqual(hostedTarget(process.env), { socket, engine, hosted });
      assert.equal(docker("info", "--format", "{{.ID}}"), engine);
      return;
    }
    assert.equal(
      docker("info", "--format", "{{.Name}} {{.ID}}"),
      "colima-qb18 " + engine,
    );
  }
  function empty() {
    machine();
    assert.equal(docker("ps", "-aq"), "");
    assert.equal(docker("volume", "ls", "-q"), "");
  }
  const files = {
    "config.json": JSON.stringify({
      project_id: project,
      db: {
        port: 58482,
        shadow_port: 58480,
        major_version: 17,
        seed: { enabled: true, sql_paths: ["./seed.sql"] },
      },
    }),
    ["migrations/" + migration]: readFileSync(
      join(fixture, "migrations", migration),
      "utf8",
    ),
    "seed.sql": readFileSync(join(fixture, "seed.sql"), "utf8"),
  };
  function inputs() {
    safeHome();
    for (const [name, body] of Object.entries(files))
      assert.equal(readFileSync(join(dir, name), "utf8"), body);
    assert.deepEqual(readdirSync(join(dir, "migrations")), [migration]);
    for (const file of [
      ".env",
      "supabase/.env",
      "supabase/.temp/project-ref",
      "supabase/config.toml",
      "supabase/config.jsonc",
    ])
      assert.ok(
        !existsSync(join(root, file)),
        "Unexpected project configuration",
      );
  }
  function own() {
    machine();
    inputs();
    const label = '{{index .Labels "com.supabase.cli.project"}}';
    verifyOwnership(
      {
        engine,
        containers: docker("ps", "-a", "--format", "{{.Names}}"),
        volumes: docker("volume", "ls", "-q"),
        containerProject: docker(
          "inspect",
          "--format",
          label.replace(".Labels", ".Config.Labels"),
          db,
        ),
        volumeProject: docker("volume", "inspect", "--format", label, db),
        mount: docker(
          "inspect",
          "--format",
          "{{range .Mounts}}{{.Type}}:{{.Name}}{{end}}",
          db,
        ).replace(/^volume:/, ""),
        port: docker(
          "inspect",
          "--format",
          '{{(index (index .NetworkSettings.Ports "5432/tcp") 0).HostPort}}',
          db,
        ),
        healthy: docker("inspect", "--format", "{{.State.Health.Status}}", db),
      },
      engine,
      project,
    );
  }
  function samples() {
    return sql(
      "select owner_id, marker from qb_probe.samples order by owner_id",
    );
  }
  const a = "00000000-0000-4000-8000-000000000001";
  const b = "00000000-0000-4000-8000-000000000002";
  function verifyRows() {
    assert.equal(samples(), a + "|fixture-a\n" + b + "|fixture-b");
    assert.equal(
      sql("select version from supabase_migrations.schema_migrations"),
      "20261222000100",
    );
    // Each transaction has its own connection. Assertions execute after SET ROLE.
    for (const [id, expected] of [
      [a, "authenticated|fixture-a"],
      [b, "authenticated|fixture-b"],
      [null, "anon|none"],
    ]) {
      const role = id ? "authenticated" : "anon";
      const claim = id ? "set local request.jwt.claim.sub = '" + id + "';" : "";
      assert.equal(
        sql(
          "begin; set local role " +
            role +
            "; " +
            claim +
            "select current_user, coalesce(string_agg(marker, ',' order by marker),'none') from qb_probe.samples; rollback;",
        ),
        expected,
      );
    }
  }
  function snapshot() {
    own();
    verifyRows();
    // PG17 adds a fresh psql restriction token to each dump. Compare DDL, never execute the dump.
    const schema = inside(
      "pg_dump",
      "-U",
      "postgres",
      "-d",
      "postgres",
      "--schema-only",
      "--schema=qb_probe",
    ).replace(/^\\(?:un)?restrict [A-Za-z0-9]+$/gm, "");
    assert.match(schema, /CREATE TABLE qb_probe.samples/);
    assert.match(schema, /CREATE POLICY read_own/);
    const types = cli("gen", "types", "typescript", "--schema", "qb_probe");
    writeFileSync(join(root, "database.ts"), types);
    writeFileSync(
      join(root, "contract.ts"),
      `
      import type {Database} from "./database";
      type Row = Database["qb_probe"]["Tables"]["samples"]["Row"];
      type Equal<T,U> = (<V>()=>V extends T ? 1 : 2) extends (<V>()=>V extends U ? 1 : 2) ? true : false;
      const verified: Equal<Row, {owner_id:string;marker:string}> = true;
    `,
    );
    const check = spawnSync(
      process.execPath,
      [
        resolve("node_modules/typescript/bin/tsc"),
        "--strict",
        "--noEmit",
        "--target",
        "ES2022",
        "--module",
        "ESNext",
        "--moduleResolution",
        "bundler",
        "contract.ts",
      ],
      { cwd: root, env, encoding: "utf8" },
    );
    assert.equal(check.status, 0, check.stdout?.slice(0, 500));
    const data = samples();
    console.log(
      "SHA256 schema",
      hash(schema),
      "rows",
      hash(data),
      "types",
      hash(types),
    );
    return { schema, data, types };
  }
  console.log("Isolated project", project);
  assert.equal(cli("--version").trim(), "3.7.0");
  mkdirSync(join(dir, "migrations"), { recursive: true });
  for (const [name, body] of Object.entries(files))
    writeFileSync(join(dir, name), body, { flag: "wx" });
  empty();
  inputs();
  let clean = false;
  let started = false;
  try {
    tunnel("forward");
    try {
      try {
        cli("db", "start");
        started = true;
        const baseline = snapshot();
        for (let i = 1; i <= 2; i++) {
          own();
          verifyRows();
          sql(
            "insert into qb_probe.samples values ('00000000-0000-4000-8000-000000000003','reset-marker')",
          );
          assert.equal(
            samples(),
            baseline.data +
              "\n00000000-0000-4000-8000-000000000003|reset-marker",
          );
          own();
          cli("db", "reset");
          assert.deepEqual(snapshot(), baseline, "Replay drift");
          console.log("Verified reset", i);
        }
        const output = mkdtempSync(join(tmpdir(), "qb-types-"));
        writeFileSync(join(output, "database.ts"), baseline.types, {
          flag: "wx",
        });
        console.log("Generated types", join(output, "database.ts"));
      } finally {
        // A failed start can leave partial resources. Never guess ownership.
        if (started) {
          own();
          cli("stop", "--project-id", project, "--no-backup");
        }
        empty();
        clean = true;
      }
    } finally {
      tunnel("cancel");
      if (clean) {
        rmSync(root, { recursive: true });
        console.log("Verified teardown");
      }
    }
  } catch (error) {
    if (existsSync(root))
      console.error("Retained isolated workspace for inspection:", root);
    throw error;
  }
}
if (process.argv.length === 3 && process.argv[2] === "--target=github-hosted")
  replay(hostedTarget(process.env));
else runDisposable(process.argv.slice(2), process.env, replay);
