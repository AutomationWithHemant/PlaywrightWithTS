import {test} from "@playwright/test"

test("Fill Press and Pressing Practices",async({page})=>{
   /* await page.goto("https://ultimateqa.com/filling-out-forms")
    await page.locator('#et_pb_contact_name_0').fill("Hemant Gandhi")
    await page.locator('#et_pb_contact_message_0').fill("Testcases we area learning")
*/
   // await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_global_contenteditable");
    //await page.waitForTimeout(2000);
   // await page.locator('iframe[name="iframeResult"]').contentFrame().getByText('This is a paragraph. It is').fill("Testing contentEditable with journeytoautomation")
    //await page.waitForTimeout(2000);

    await page.goto("https://www.google.com/")
    await page.locator('#APjFqb').pressSequentially("Playwright",{delay:1000})
    //await page.waitForTimeout(12000);
    //await page.locator('#APjFqb').press("ArrowDown+ArrowDown+ArrowDown")
    //  await page.locator('#APjFqb').press("Enter")
    await page.locator('#APjFqb').press("Backspace")
})