import {test} from "@playwright/test"

test("Practice Different Type of clicks",async({page})=>{
    //await page.goto("https://the-internet.herokuapp.com/add_remove_elements/")
    //await page.getByRole('button', { name: 'Add Element' }).dblclick()
    //await page.waitForTimeout(12000);

    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")
    await page.getByText('right click me', { exact: true }).click({button:'right'})
    await page.waitForTimeout(2000);
    await page.getByText('Copy', { exact: true }).click()
    await page.waitForTimeout(120000);
})