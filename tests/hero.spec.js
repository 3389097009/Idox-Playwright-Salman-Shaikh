import { test, expect } from "@playwright/test";

test.describe("Hero Section", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/");
    });

    test("TC-008 Verify hero heading is displayed", async ({ page }) => {
        await expect(page.getByTestId("hero-heading")).toBeVisible();
        await expect(page.getByTestId("hero-heading")).toContainText("Idox build tools");
    });

    test("TC-009 Verify hero description is displayed", async ({ page }) => {
        await expect(page.getByTestId("hero-description")).toBeVisible();
    });

    test("TC-010 Verify Start for Free button is visible and clickable", async ({ page }) => {
        const startButton = page.getByTestId("start-free-button");

        await expect(startButton).toBeVisible();
        await expect(startButton).toBeEnabled();

        await startButton.click();
    });

    test("TC-011 Verify Documentation button is visible and clickable", async ({ page }) => {
        const docsButton = page.getByTestId("documentation-button");

        await expect(docsButton).toBeVisible();
        await expect(docsButton).toBeEnabled();

        await docsButton.click();
    });

    test("TC-012 Verify both hero videos are displayed", async ({ page }) => {
        await expect(page.getByTestId("hero-video-1")).toBeVisible();
        await expect(page.getByTestId("hero-video-2")).toBeVisible();
    });

});