import { test, expect } from "@playwright/test";

test.describe("Signup Page", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/signup");
    });

    test("TC-023 Verify Signup page loads successfully", async ({ page }) => {
        await expect(page.getByTestId("signup-page")).toBeVisible();
        await expect(page.getByTestId("signup-card")).toBeVisible();
    });

    test("TC-024 Verify signup heading and subheading are displayed", async ({ page }) => {
        await expect(page.getByTestId("signup-heading")).toBeVisible();
        await expect(page.getByTestId("signup-subheading")).toBeVisible();
    });

    test("TC-025 Verify all input fields are displayed", async ({ page }) => {
        await expect(page.getByTestId("name-input")).toBeVisible();
        await expect(page.getByTestId("email-input")).toBeVisible();
        await expect(page.getByTestId("password-input")).toBeVisible();
        await expect(page.getByTestId("confirm-password-input")).toBeVisible();
    });

    test("TC-026 Verify user can enter data into all input fields", async ({ page }) => {
        await page.getByTestId("name-input").fill("John Doe");
        await page.getByTestId("email-input").fill("john@example.com");
        await page.getByTestId("password-input").fill("Password123");
        await page.getByTestId("confirm-password-input").fill("Password123");

        await expect(page.getByTestId("name-input")).toHaveValue("John Doe");
        await expect(page.getByTestId("email-input")).toHaveValue("john@example.com");
        await expect(page.getByTestId("password-input")).toHaveValue("Password123");
        await expect(page.getByTestId("confirm-password-input")).toHaveValue("Password123");
    });

    test("TC-027 Verify password visibility toggle works", async ({ page }) => {
        const password = page.getByTestId("password-input");

        await expect(password).toHaveAttribute("type", "password");

        await page.getByTestId("toggle-password").click();

        await expect(password).toHaveAttribute("type", "text");
    });

    test("TC-028 Verify confirm password visibility toggle works", async ({ page }) => {
        const confirmPassword = page.getByTestId("confirm-password-input");

        await expect(confirmPassword).toHaveAttribute("type", "password");

        await page.getByTestId("toggle-confirm-password").click();

        await expect(confirmPassword).toHaveAttribute("type", "text");
    });

    test("TC-029 Verify Terms & Conditions checkbox can be checked", async ({ page }) => {
        const checkbox = page.getByTestId("terms-checkbox");

        await checkbox.check();

        await expect(checkbox).toBeChecked();
    });

    test("TC-030 Verify Create Account button is visible and enabled", async ({ page }) => {
        const signupButton = page.getByTestId("signup-button");

        await expect(signupButton).toBeVisible();
        await expect(signupButton).toBeEnabled();
    });

    test("TC-031 Verify Google Signup button is displayed", async ({ page }) => {
        await expect(page.getByTestId("google-signup-button")).toBeVisible();
        await expect(page.getByTestId("google-signup-button")).toBeEnabled();
    });

    test("TC-032 Verify Sign In link navigates to Sign In page", async ({ page }) => {
        await page.getByTestId("login-link").click();

        await expect(page).toHaveURL(/signin/);
        await expect(page.getByTestId("signin-page")).toBeVisible();
    });

});