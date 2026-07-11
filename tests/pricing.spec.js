import { test, expect } from "@playwright/test";

test.describe("Pricing Section", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/");
    });

    test("TC-017 Verify all pricing plans are displayed", async ({ page }) => {
        const pricingCards = page.locator('[data-testid^="pricing-card-"]');

        // Verify at least one pricing card exists
        await expect(pricingCards.first()).toBeVisible();

        const count = await pricingCards.count();
        expect(count).toBeGreaterThan(0);

        // Verify every pricing card is visible
        for (let i = 0; i < count; i++) {
            await expect(pricingCards.nth(i)).toBeVisible();
            await expect(page.getByTestId(`pricing-title-${i}`)).toBeVisible();
            await expect(page.getByTestId(`pricing-price-${i}`)).toBeVisible();
            await expect(page.getByTestId(`pricing-features-${i}`)).toBeVisible();
        }
    });

    test("TC-018 Verify Pro plan displays the Most Popular badge", async ({ page }) => {
        await expect(page.getByTestId("most-popular-badge")).toBeVisible();
        await expect(page.getByTestId("most-popular-badge")).toContainText("Most Popular");
    });

    test("TC-019 Verify Subscribe button is displayed for every pricing plan", async ({ page }) => {
        const pricingCards = page.locator('[data-testid^="pricing-card-"]');

        const count = await pricingCards.count();

        for (let i = 0; i < count; i++) {
            const subscribeButton = page.getByTestId(`subscribe-button-${i}`);

            await expect(subscribeButton).toBeVisible();
            await expect(subscribeButton).toBeEnabled();

            // Optional: Verify button text
            await expect(subscribeButton).toHaveText("Subscribe");
        }
    });

});