import assert from "node:assert/strict";
import { isAbsolute, join, normalize } from "node:path";

export function runDisposable(args, env, run) {
  const engine = env.QB_DB_ENGINE;
  const base = env.XDG_CONFIG_HOME;
  const overrides = Object.keys(env).filter(
    (k) =>
      k !== "QB_DB_ENGINE" &&
      /^(DOCKER_|SUPABASE_|PG[A-Z]|DATABASE_|DB_|QB_DB_|POSTGRES_)/i.test(k),
  );
  if (
    args.length !== 1 ||
    args[0] !== "--target=qb18" ||
    !base ||
    !isAbsolute(base) ||
    normalize(base) !== base ||
    base.includes("..") ||
    !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(engine) ||
    overrides.length
  )
    throw new Error("Refusing missing, ambiguous or nonlocal database target");
  return run({
    socket: "unix://" + join(base, "colima/qb18/docker.sock"),
    engine,
  });
}

export function verifyOwnership(state, engine, project) {
  const db = "supabase_db_" + project;
  assert.deepEqual(
    state,
    {
      engine,
      containers: db,
      volumes: db,
      containerProject: project,
      volumeProject: project,
      mount: db,
      port: "58482",
      healthy: "healthy",
    },
    "Refusing unexpected database identity or health",
  );
}

export function verifyHome(home, actual, present, entries) {
  function localMetadata(file) {
    if (file.name === "cli-latest") return file.isFile();
    return (
      file.name === "locks" &&
      file.isDirectory() &&
      entries(join(actual, ".supabase", "locks")).every(
        (lock) =>
          lock.isFile() &&
          /^docker-(lifecycle|project-[0-9a-f]{64})\.lock$/.test(lock.name),
      )
    );
  }
  if (
    !actual ||
    home !== actual ||
    (present(join(actual, ".supabase")) &&
      entries(join(actual, ".supabase")).some(
        (file) => !localMetadata(file),
      )) ||
    [".config/supabase", ".pgpass", ".pg_service.conf"].some((file) =>
      present(join(actual, file)),
    )
  )
    throw new Error(
      "Refusing substituted HOME or personal connection settings",
    );
}
