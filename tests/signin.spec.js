import { test, expect } from "@playwright/test";

test.describe("Sign In Page", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/signin");
    });

    test("TC-033 Verify Sign In page loads successfully", async ({ page }) => {
        await expect(page.getByTestId("signin-page")).toBeVisible();
        await expect(page.getByTestId("signin-card")).toBeVisible();
    });

    test("TC-034 Verify email and password fields accept input", async ({ page }) => {
        await page.getByTestId("email-input").fill("john@example.com");
        await page.getByTestId("password-input").fill("Password123");

        await expect(page.getByTestId("email-input")).toHaveValue("john@example.com");
        await expect(page.getByTestId("password-input")).toHaveValue("Password123");
    });

    test("TC-035 Verify password visibility toggle works", async ({ page }) => {
        const password = page.getByTestId("password-input");

        await expect(password).toHaveAttribute("type", "password");

        await page.getByTestId("toggle-password").click();

        await expect(password).toHaveAttribute("type", "text");
    });

    test("TC-036 Verify Sign In button and Google Sign In button are displayed", async ({ page }) => {
        await expect(page.getByTestId("signin-button")).toBeVisible();
        await expect(page.getByTestId("signin-button")).toBeEnabled();

        await expect(page.getByTestId("google-signin-button")).toBeVisible();
        await expect(page.getByTestId("google-signin-button")).toBeEnabled();
    });

    test("TC-037 Verify Sign Up link navigates to Signup page", async ({ page }) => {
        await page.getByTestId("signup-link").click();

        await expect(page).toHaveURL(/signup/);
        await expect(page.getByTestId("signup-page")).toBeVisible();
    });

});