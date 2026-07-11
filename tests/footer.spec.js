import { test, expect } from "@playwright/test";

test.describe("Footer Section", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/");
    });

    test("TC-022 Verify all footer sections and links are displayed", async ({ page }) => {

        // Verify Footer is visible
        await expect(page.getByTestId("footer")).toBeVisible();

        // Resources
        await expect(page.getByTestId("resources-heading")).toBeVisible();

        const resources = page.locator('[data-testid^="resources-link-"]');
        const resourcesCount = await resources.count();

        for (let i = 0; i < resourcesCount; i++) {
            await expect(resources.nth(i)).toBeVisible();
        }

        // Platform
        await expect(page.getByTestId("platform-heading")).toBeVisible();

        const platform = page.locator('[data-testid^="platform-link-"]');
        const platformCount = await platform.count();

        for (let i = 0; i < platformCount; i++) {
            await expect(platform.nth(i)).toBeVisible();
        }

        // Community
        await expect(page.getByTestId("community-heading")).toBeVisible();

        const community = page.locator('[data-testid^="community-link-"]');
        const communityCount = await community.count();

        for (let i = 0; i < communityCount; i++) {
            await expect(community.nth(i)).toBeVisible();
        }

    });

});