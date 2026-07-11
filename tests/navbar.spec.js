import { test, expect } from "@playwright/test";

test.describe("Navbar", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/");
    });

    test("TC-001 Verify application launches successfully", async ({ page }) => {
        await expect(page).toHaveURL("http://localhost:5173/");
        await expect(page.getByTestId("navbar")).toBeVisible();
    });


    test("TC-003 Verify company logo is visible", async ({ page }) => {
        await expect(page.getByTestId("navbar-logo")).toBeVisible();
        await expect(page.getByTestId("navbar-title")).toHaveText("Idox");
    });

    test("TC-004 Verify all navigation menu items are visible", async ({ page }) => {
        await expect(page.getByTestId("navbar-menu")).toBeVisible();

        const navItems = page.locator('[data-testid^="nav-item-"]');

        await expect(navItems).toHaveCount(4); // Change if your menu count is different
    });

    test("TC-005 Verify Sign Up button navigates to Signup page", async ({ page }) => {
        await page.getByTestId("signup-link").click();

        await expect(page).toHaveURL(/.*signup/);
        await expect(page.getByTestId("signup-page")).toBeVisible();
    });

    test("TC-006 Verify Order Food button navigates to Order Food page", async ({ page }) => {
        await page.getByTestId("create-account-button").click();

        await expect(page).toHaveURL(/.*order-food/);
        await expect(page.getByTestId("food-page")).toBeVisible();
    });

    test("TC-007 Verify mobile menu drawer opens and closes", async ({ page }) => {
        await page.setViewportSize({
            width: 390,
            height: 844,
        });

        await page.goto("http://localhost:5173/");

        const menuButton = page.getByTestId("mobile-menu-button");

        await expect(menuButton).toBeVisible();

        await menuButton.click();

        await expect(page.getByTestId("mobile-drawer")).toBeVisible();

        await menuButton.click();

        await expect(page.getByTestId("mobile-drawer")).toBeHidden();
    });
});