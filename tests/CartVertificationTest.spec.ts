import {test,expect,Page} from "@playwright/test"
let page: Page;

test.beforeAll(async({browser})=>{
    //test.slow();
    page = await browser.newPage();
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
})

test.afterAll(async({})=>{
//Logout
await page.getByRole('button', { name: 'Open Menu' }).click();
await page.locator('[data-test="logout-sidebar-link"]').click();
})

test("Adding item to Cart verification",async ({})=>{
await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
await page.locator('[data-test="shopping-cart-link"]').click();
await page.locator('[data-test="item-4-title-link"]').click();
await page.locator('[data-test="shopping-cart-link"]').click();

})
test("Completing the order",async({})=>{
/*await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
await page.locator('[data-test="shopping-cart-link"]').click();
await page.locator('[data-test="item-4-title-link"]').click();
await page.locator('[data-test="shopping-cart-link"]').click();*/
await page.locator('[data-test="checkout"]').click();
await page.locator('[data-test="firstName"]').click();
await page.locator('[data-test="firstName"]').fill('fdssdsf');
await page.locator('[data-test="firstName"]').press('Tab');
await page.locator('[data-test="lastName"]').fill('dsfsdfd');
await page.locator('[data-test="lastName"]').press('Tab');
await page.locator('[data-test="postalCode"]').fill('dssdfdsf');
await page.locator('[data-test="continue"]').click();
await page.locator('[data-test="finish"]').click();
await page.locator('[data-test="complete-header"]').dblclick();
})