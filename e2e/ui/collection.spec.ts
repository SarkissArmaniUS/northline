import { expect, test } from "@playwright/test";

test("a category page lists only its own products and links to the other category", async ({ page }) => {
    await page.goto("/collections/running");
    const main = page.locator("main");

    await expect(page.getByRole("heading", { level: 1, name: /running/i })).toBeVisible();
    await expect(main.getByRole("link", { name: /E2E Runner/ })).toBeVisible();
    await expect(main.getByRole("link", { name: /E2E Lifestyle/ })).toHaveCount(0);

    await main.getByRole("link", { name: /shop lifestyle/i }).click();
    await expect(page).toHaveURL(/\/collections\/lifestyle$/);
    await expect(page.getByRole("heading", { level: 1, name: /lifestyle/i })).toBeVisible();
});

test("the header navigation reaches a category page", async ({ page }) => {
    await page.goto("/");
    await page.locator("header").getByRole("link", { name: /^running$/i }).click();
    await expect(page).toHaveURL(/\/collections\/running$/);
});

test("an unknown category returns 404", async ({ page }) => {
    const res = await page.goto("/collections/boots");
    expect(res?.status()).toBe(404);
});