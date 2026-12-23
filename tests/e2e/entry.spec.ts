import { expect, test } from "@playwright/test";

test("built entry works without a backend", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "QuoteBuilder", exact: true }),
  ).toBeVisible();
  const workers = await page.evaluate(async () => {
    return (await navigator.serviceWorker.getRegistrations()).length;
  });
  expect(workers).toBe(0);
  expect(errors).toEqual([]);
});
