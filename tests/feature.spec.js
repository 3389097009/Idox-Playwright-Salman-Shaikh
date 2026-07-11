import { test, expect } from "@playwright/test";

test.describe("Feature Section", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/");
    });

    test("TC-013 Verify feature heading is displayed", async ({ page }) => {
        const heading = page.getByTestId("feature-heading");

        await expect(heading).toBeVisible();
        await expect(heading).toContainText("Easily build");
    });

    test("TC-014 Verify all feature cards are displayed", async ({ page }) => {
        const featureCards = page.locator('[data-testid^="feature-card-"]');

        // Verify at least one feature card is displayed
        await expect(featureCards.first()).toBeVisible();

        const count = await featureCards.count();
        expect(count).toBeGreaterThan(0);

        // Verify every feature card is visible
        for (let i = 0; i < count; i++) {
            await expect(featureCards.nth(i)).toBeVisible();
        }
    });

});