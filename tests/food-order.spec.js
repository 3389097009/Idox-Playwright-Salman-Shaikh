import { test, expect } from "@playwright/test";

test.describe("Food Ordering Page", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/order-food");
    });

    test("TC-038 Verify Food page loads successfully", async ({ page }) => {
        await expect(page.getByTestId("food-page")).toBeVisible();
        await expect(page.getByTestId("page-heading")).toBeVisible();
    });

    test("TC-039 Verify API loads food cards successfully", async ({ page }) => {
        await page.waitForSelector('[data-testid^="food-card-"]');

        const cards = page.locator('[data-testid^="food-card-"]');
        expect(await cards.count()).toBeGreaterThan(0);
    });

    test("TC-040 Verify search filters food items", async ({ page }) => {
        await page.waitForSelector('[data-testid^="food-card-"]');

        const firstFood = page.locator('[data-testid^="food-name-"]').first();
        const foodName = await firstFood.textContent();

        await page.getByTestId("search-input").fill(foodName);

        await expect(firstFood).toContainText(foodName);
    });

    test("TC-041 Verify Add to Cart updates cart count", async ({ page }) => {
        await page.waitForSelector('[data-testid^="add-cart-"]');

        await page.locator('[data-testid^="add-cart-"]').first().click();

        await expect(page.getByTestId("cart-count")).toContainText("1");
    });

    test("TC-042 Verify added product appears inside cart", async ({ page }) => {
        await page.waitForSelector('[data-testid^="add-cart-"]');

        await page.locator('[data-testid^="add-cart-"]').first().click();

        const cartItem = page.locator('[data-testid^="cart-item-"]').first();

        await expect(cartItem).toBeVisible();
    });

    test("TC-043 Verify quantity increases", async ({ page }) => {
        await page.waitForSelector('[data-testid^="add-cart-"]');

        await page.locator('[data-testid^="add-cart-"]').first().click();

        await page.locator('[data-testid^="increase-"]').first().click();

        await expect(page.locator('[data-testid^="quantity-"]').first()).toHaveText("2");
    });

    test("TC-044 Verify quantity decreases", async ({ page }) => {
        await page.waitForSelector('[data-testid^="add-cart-"]');

        await page.locator('[data-testid^="add-cart-"]').first().click();

        await page.locator('[data-testid^="increase-"]').first().click();

        await page.locator('[data-testid^="decrease-"]').first().click();

        await expect(page.locator('[data-testid^="quantity-"]').first()).toHaveText("1");
    });

    test("TC-045 Verify Remove button removes product from cart", async ({ page }) => {
        await page.waitForSelector('[data-testid^="add-cart-"]');

        await page.locator('[data-testid^="add-cart-"]').first().click();

        await page.locator('[data-testid^="remove-"]').first().click();

        await expect(page.getByTestId("empty-cart")).toBeVisible();
    });

    test("TC-046 Verify Clear Cart removes all products", async ({ page }) => {
        await page.waitForSelector('[data-testid^="add-cart-"]');

        await page.locator('[data-testid^="add-cart-"]').nth(0).click();
        await page.locator('[data-testid^="add-cart-"]').nth(1).click();

        await page.getByTestId("clear-cart").click();

        await expect(page.getByTestId("empty-cart")).toBeVisible();
    });

    test("TC-047 End-to-End: API → Add Product → Buy Now → Success Alert", async ({ page }) => {

        // Wait until API data loads
        await page.waitForSelector('[data-testid^="food-card-"]');

        // Handle browser alert
        page.on("dialog", async dialog => {
            expect(dialog.message()).toContain("Order Placed Successfully!");
            await dialog.accept();
        });

        // Add first product
        await page.locator('[data-testid^="add-cart-"]').first().click();

        // Verify cart updated
        await expect(page.getByTestId("cart-count")).toContainText("1");

        // Buy product
        await page.getByTestId("buy-now").click();
    });

});