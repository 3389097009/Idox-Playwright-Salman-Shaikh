import { test, expect } from "@playwright/test";

test.describe("Workflow Section", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/");
    });

    test("TC-015 Verify workflow image is displayed", async ({ page }) => {
        const workflowImage = page.getByTestId("workflow-image");

        await expect(workflowImage).toBeVisible();
        await expect(workflowImage).toHaveAttribute("alt", "Coding Workflow");
    });

    test("TC-016 Verify all workflow checklist items are displayed", async ({ page }) => {
        const workflowItems = page.locator('[data-testid^="workflow-item-"]');

        // Verify at least one workflow item exists
        await expect(workflowItems.first()).toBeVisible();

        const count = await workflowItems.count();
        expect(count).toBeGreaterThan(0);

        // Verify every workflow item is visible
        for (let i = 0; i < count; i++) {
            await expect(workflowItems.nth(i)).toBeVisible();
            await expect(page.getByTestId(`workflow-icon-${i}`)).toBeVisible();
            await expect(page.getByTestId(`workflow-title-${i}`)).toBeVisible();
            await expect(page.getByTestId(`workflow-description-${i}`)).toBeVisible();
        }
    });

});