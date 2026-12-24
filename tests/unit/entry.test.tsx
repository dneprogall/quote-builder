import { screen } from "@testing-library/dom";
import { afterEach, expect, test, vi } from "vitest";

afterEach(() => {
  document.body.replaceChildren();
  vi.resetModules();
});

test("the entry reports a missing root", async () => {
  await expect(import("../../src/main")).rejects.toThrow(
    "Missing application root",
  );
});

test("the entry mounts the project heading", async () => {
  const root = document.createElement("div");
  root.id = "root";
  document.body.append(root);
  await import("../../src/main");
  expect(
    await screen.findByRole("heading", { name: "QuoteBuilder" }),
  ).toBeTruthy();
});
