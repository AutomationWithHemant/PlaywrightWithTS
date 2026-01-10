import {test,expect} from "@playwright/test"
test.slow(({browserName})=>browserName==="chromium");
test("Title verification",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveTitle("Swag Labs")
   // await expect(page.locator('#shopping_cart_container a')).toBeVisible();
});

test("Succesful Login verification",async({page})=>{
    //test.slow();
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('#shopping_cart_container a')).toBeVisible();
});

test("UnSuccesful Login verification",async({page,browserName})=>{
    test.setTimeout(50000)
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username1"]').fill("standard_user_wrong");//30sec
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('#shopping_cart_container a')).toBeVisible(); //10sec
});

test("Login verification",async({page,browserName})=>{
    test.setTimeout(50000)
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user_wrong");//30sec
  });
