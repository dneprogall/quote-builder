export function checkResults(results) {
  const jobs = ["foundation", "browser", "database"];
  return (
    jobs.every((id) => results[id]?.result === "success") &&
    Object.values(results).every((job) => job.result === "success")
  );
}

export function reviewDiff(line, file = "") {
  if (line.startsWith("-"))
    return /\b(expect|assert|fail|ok|deepEqual|strictEqual)\b|\.to[A-Z]\w*\(/.test(
      line,
    );
  if (!line.startsWith("+")) return false;
  if (
    /\.[cm]?[jt]sx?$/.test(file) &&
    /^\+\s*"\+(?:[^"\\]|\\.)*",?\s*$/.test(line)
  )
    return false;
  return /\.(skip|only|todo|skipIf|runIf|fixme|fail)\b|\b(fit|xit|xdescribe|fdescribe)\s*\(|\b(skip|todo|only)\s*:\s*true|continue-on-error\s*:|(?:\/\/|\/\*|\*)\s*(?:@ts-(ignore|nocheck)|eslint-disable)/i.test(
    line,
  );
}

export function hostedTarget(env) {
  if (
    env.GITHUB_ACTIONS !== "true" ||
    env.RUNNER_ENVIRONMENT !== "github-hosted" ||
    env.RUNNER_OS !== "Linux" ||
    env.RUNNER_ARCH !== "X64" ||
    env.GITHUB_EVENT_NAME !== "pull_request" ||
    env.GITHUB_REPOSITORY !== "dneprogall/quote-builder" ||
    !/^refs\/pull\/[1-9]\d*\/merge$/.test(env.GITHUB_REF) ||
    !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(env.QB_DB_ENGINE) ||
    Object.keys(env).some(
      (k) =>
        k !== "QB_DB_ENGINE" &&
        /^(DOCKER_|SUPABASE_|PG[A-Z]|DATABASE_|DB_|QB_DB_|POSTGRES_)/i.test(k),
    )
  )
    throw new Error("Refusing unknown runner or Docker target");
  return {
    socket: "unix:///var/run/docker.sock",
    engine: env.QB_DB_ENGINE,
    hosted: true,
  };
}
