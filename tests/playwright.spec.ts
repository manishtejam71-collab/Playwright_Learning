import {expect, test} from "@playwright/test"

test("Launching a page",async({page})=>{
    await   page.goto('https://www.flipkart.com/');
    await   page.locator('span[role="button"]').click();
})