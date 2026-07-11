import { test, expect } from "@playwright/test";

test.describe("Testimonials Section", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("http://localhost:5173/");
    });

    test("TC-020 Verify testimonials section is displayed", async ({ page }) => {
        const testimonialsContainer = page.getByTestId("testimonials-container");

        await expect(testimonialsContainer).toBeVisible();

        const testimonialCards = page.locator('[data-testid^="testimonial-card-"]');

        await expect(testimonialCards.first()).toBeVisible();

        const count = await testimonialCards.count();
        expect(count).toBeGreaterThan(0);
    });

});