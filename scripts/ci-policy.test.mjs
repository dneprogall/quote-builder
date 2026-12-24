import test from "node:test";
import assert from "node:assert/strict";
import { checkResults, reviewDiff, hostedTarget } from "./ci-policy.mjs";

const statuses = {
  foundation: { result: "success" },
  browser: { result: "success" },
  database: { result: "success" },
};
test("all mandatory jobs passed", () =>
  assert.equal(checkResults(statuses), true));
for (const result of [
  "skipped",
  "failure",
  "cancelled",
  "neutral",
  undefined,
]) {
  test("reject mandatory job " + String(result), () => {
    for (const id of Object.keys(statuses)) {
      const run = { ...statuses, [id]: { result } };
      if (!result) delete run[id];
      assert.equal(checkResults(run), false);
    }
  });
}
const violations = [
  "+test.skip('bad')",
  "+it.only('a')",
  "+describe.todo('b')",
  "-  expect(value).toEqual(1)",
  "-  assert.ok(value)",
  "+ continue-on-error: true",
  "+ // @ts-ignore",
  "+ // eslint-disable-next-line",
  "+test('a', {skip:true})",
];
for (const line of violations) {
  test("flag " + line, () => assert.equal(reviewDiff(line), true));
}
test("keep ordinary assertions", () =>
  assert.equal(reviewDiff("+assert.equal(x,1)"), false));
const env = {
  GITHUB_ACTIONS: "true",
  RUNNER_ENVIRONMENT: "github-hosted",
  RUNNER_OS: "Linux",
  RUNNER_ARCH: "X64",
  GITHUB_EVENT_NAME: "pull_request",
  GITHUB_REPOSITORY: "dneprogall/quote-builder",
  GITHUB_REF: "refs/pull/1/merge",
  QB_DB_ENGINE: "11111111-1111-4111-8111-111111111111",
};
test("explicit ephemeral Docker engine", () =>
  assert.equal(hostedTarget(env).socket, "unix:///var/run/docker.sock"));
for (const key of [
  ...Object.keys(env),
  "DATABASE_URL",
  "DOCKER_HOST",
  "SUPABASE_DB_URL",
  "PGUSER",
  "QB_DB_URL",
]) {
  test("refuse runner override " + key, () =>
    assert.throws(
      () => hostedTarget({ ...env, [key]: "external" }),
      /Refusing/,
    ),
  );
}

test("quoted fixture is data but trailing code is still scanned", () => {
  const example = violations[1];
  const input = JSON.stringify(example);
  assert.equal(reviewDiff("+  " + input + ",", "fixture.mjs"), false);
  assert.equal(
    reviewDiff("+  " + input + "; " + example.slice(1), "fixture.mjs"),
    true,
  );
});
