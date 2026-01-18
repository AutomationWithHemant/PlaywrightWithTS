import {test} from "@playwright/test"

/*test("Handle iframe with Name",async({page})=>{
    await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form")
    const w3frameUse = page.frame("iframeResult");
    await w3frameUse.locator('#fname').fill("Testing learning")
    await page.waitForTimeout(12000);
})

test("Handle iframe with URL",async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_iframe.asp")
    const w3framex = page.frame({url:"https://www.w3schools.com/html/default.asp"});
    await w3framex?.getByRole('button', { name: 'Button to open search field' }).click()
     await w3framex?.getByRole('textbox', { name: 'Search field' }).fill("Hemant");
    await page.waitForTimeout(12000);
})*/

test("Handle Iframe with framelocator",async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_iframe.asp")
    await page.locator('iframe[title="W3Schools HTML Tutorial"]').contentFrame().getByRole('button', { name: 'Button to open search field' }).click();await page.getByRole('button', { name: 'Sign in to your account' }).click();
     await page.waitForTimeout(12000);
    await page.getByRole('button', { name: 'Sign in to your account' }).click();
    await page.waitForTimeout(12000);
    })