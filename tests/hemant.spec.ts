import { test } from "@playwright/test";

test.describe("Journey to Automation Tests", () => {
    test("Verify homepage title", async ({ page }) => {
        await page.goto("https://journeytoautomation.org");
        const title = await page.title();
        console.log("Page title is:", title);
        test.expect(title).toBe("Journey to Automation");
    });

    test("Check navigation to blog section", async ({ page }) => {
        await page.goto("https://journeytoautomation.org");
        await page.click("text=Blog");
        const url = page.url();
        console.log("Navigated to:", url);
        test.expect(url).toContain("/blog");
    });

    test("Validate contact page form", async ({ page }) => {
        await page.goto("https://journeytoautomation.org/contact");
        const formExists = await page.isVisible("form#contact-form");
        console.log("Contact form visibility:", formExists);
        test.expect(formExists).toBeTruthy();
    });
});
