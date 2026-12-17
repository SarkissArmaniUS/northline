import { expect, test } from "@playwright/test";

test.describe("languages", () => {
    test("English is served from the root", async ({ page }) => {
        await page.goto("/");
        await expect(page.locator("html")).toHaveAttribute("lang", "en");
        await expect(page.locator("header").getByRole("link", { name: /^Cart/ })).toBeVisible();
    });

    test("French is served from /fr", async ({ page }) => {
        await page.goto("/fr");
        await expect(page.locator("html")).toHaveAttribute("lang", "fr");
        await expect(page.locator("header").getByRole("link", { name: /^Panier/ })).toBeVisible();
    });

    test("German is served from /de", async ({ page }) => {
        await page.goto("/de");
        await expect(page.locator("html")).toHaveAttribute("lang", "de");
        await expect(page.locator("header").getByRole("link", { name: /^Warenkorb/ })).toBeVisible();
    });

    test("Italian is served from /it", async ({ page }) => {
        await page.goto("/it");
        await expect(page.locator("html")).toHaveAttribute("lang", "it");
        await expect(page.locator("header").getByRole("link", { name: /^Carrello/ })).toBeVisible();
    });

    test("French links keep the visitor in French", async ({ page }) => {
        await page.goto("/fr");
        await page.locator("header nav").getByRole("link", { name: "Boutique" }).click();
        await expect(page).toHaveURL(/\/fr\/products$/);
        await expect(page.getByRole("heading", { level: 1 })).toHaveText("Boutique");
    });

    test("language switcher keeps the current page", async ({ page }) => {
        await page.goto("/products");
        await page.locator("header").getByRole("link", { name: "fr", exact: true }).click();
        await expect(page).toHaveURL(/\/fr\/products$/);
        await page.locator("header").getByRole("link", { name: "en", exact: true }).click();
        await expect(page).toHaveURL(/\/products$/);
    });

    test("/en/... redirects to the canonical unprefixed URL", async ({ page }) => {
        await page.goto("/en/products");
        await expect(page).toHaveURL(/\/products$/);
        expect(new URL(page.url()).pathname).toBe("/products");
    });

    test("pages declare hreflang alternates", async ({ page }) => {
        await page.goto("/fr/products");
        const hrefs = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) =>
            els.map((e) => `${e.getAttribute("hreflang")}:${new URL((e as HTMLLinkElement).href).pathname}`),
        );
        expect(hrefs).toEqual(expect.arrayContaining(["en:/products", "fr:/fr/products", "x-default:/products"]));
    });

    test("unknown French URLs show the French 404", async ({ page }) => {
        const res = await page.goto("/fr/does-not-exist");
        expect(res?.status()).toBe(404);
        await expect(page.getByText("Erreur 404")).toBeVisible();
    });
});
