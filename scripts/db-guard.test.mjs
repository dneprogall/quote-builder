import test from "node:test";
import assert from "node:assert/strict";
import { runDisposable, verifyOwnership, verifyHome } from "./db-guard.mjs";

const engine = "12345678-1234-1234-1234-123456789012";
const env = { QB_DB_ENGINE: engine, XDG_CONFIG_HOME: "/tmp/isolated/.config" };
const args = ["--target=qb18"];
const socket = "unix:///tmp/isolated/.config/colima/qb18/docker.sock";
test("only the dedicated VM and explicit engine pin are selected", () => {
  runDisposable(args, env, (target) =>
    assert.deepEqual(target, { socket, engine }),
  );
});
for (const [reason, flags, options] of [
  ["absent", [], env],
  ["unknown", ["--target=dev"], env],
  ["hosted", ["--target=https://example.invalid"], env],
  ["ambiguous", [...args, "--remote"], env],
  ["missing engine", args, {}],
  ["other context", args, { ...env, DOCKER_CONTEXT: "default" }],
  ["tcp socket", args, { ...env, DOCKER_HOST: "tcp://example.invalid:2375" }],
  [
    "remote URL",
    args,
    { ...env, DATABASE_URL: "postgres://example.invalid/db" },
  ],
  ["linked project", args, { ...env, SUPABASE_PROJECT_REF: "external" }],
  ["PG override", args, { ...env, PGHOST: "example.invalid" }],
]) {
  test("rejects " + reason + " before opening Docker or running CLI", () => {
    let calls = 0;
    assert.throws(
      () =>
        runDisposable(flags, options, () => {
          calls++;
        }),
      /Refusing/,
    );
    assert.equal(calls, 0);
  });
}
const project = "qb18abcd";
const db = "supabase_db_" + project;
const state = {
  engine,
  containers: db,
  volumes: db,
  containerProject: project,
  volumeProject: project,
  mount: db,
  port: "58482",
  healthy: "healthy",
};
test("sole owned live database is eligible", () =>
  verifyOwnership(state, engine, project));
for (const field of Object.keys(state)) {
  test("refuses drift in " + field, () =>
    assert.throws(() =>
      verifyOwnership({ ...state, [field]: "foreign" }, engine, project),
    ),
  );
}

test("refuses unexpected database overrides even alongside the exact pin", () => {
  for (const field of [
    "QB_DB_URL",
    "DB_HOST",
    "DB_PORT",
    "POSTGRES_URL",
    "SUPABASE_DB_URL",
  ]) {
    let calls = 0;
    assert.throws(
      () =>
        runDisposable(
          args,
          { ...env, [field]: "example.invalid" },
          () => calls++,
        ),
      /Refusing/,
    );
    assert.equal(calls, 0);
  }
});

test("refuses a substituted home or existing connection settings", () => {
  const user = "/Users/example";
  assert.throws(() => verifyHome("/tmp/other", user, () => false), /Refusing/);
  assert.throws(
    () => verifyHome(user, user, (path) => path.endsWith(".pgpass")),
    /Refusing/,
  );
  verifyHome(user, user, () => false);
});

test("only the regular CLI version cache is harmless", () => {
  const home = "/Users/example";
  const present = (path) => path === home + "/.supabase";
  const file = (name) => ({ name, isFile: () => true });
  for (const other of [
    file("access-token"),
    { name: "cli-latest", isFile: () => false },
  ])
    assert.throws(
      () => verifyHome(home, home, present, () => [file("cli-latest"), other]),
      /Refusing/,
    );
  verifyHome(home, home, present, () => [file("cli-latest")]);
});

test("CLI lock directory accepts only known Docker lock files", () => {
  const home = "/Users/example";
  const locks = { name: "locks", isDirectory: () => true };
  const run = (name) =>
    verifyHome(
      home,
      home,
      (p) => p === home + "/.supabase",
      (p) => (p.endsWith("/locks") ? [{ name, isFile: () => true }] : [locks]),
    );
  assert.throws(() => run("credentials"), /Refusing/);
  run("docker-lifecycle.lock");
  run("docker-project-" + "a".repeat(64) + ".lock");
});
