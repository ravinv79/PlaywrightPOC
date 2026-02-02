const {test, expect} = require("@playwright/test")

test("Verify Keyboard activities", async ({page})=>{

    await page.goto("https://www.google.com/")

   //await page.locator("textarea[name='q']").fill("Mukesh Otwani")

    await page.locator("textarea[name='q']").focus

    await page.keyboard.type("Mukesh Otwani!")

    await page.keyboard.press("ArrowLeft")

    await page.keyboard.down("Shift")

    for(let i=0; i<6; i++)
    {
        await page.keyboard.press("ArrowLeft")

    }

    await page.keyboard.up("Shift")

    await page.keyboard.press("Backspace")


    /*await page.keyboard.press("Control+A")

    await page.waitForTimeout(3000)

    await page.keyboard.press("Backspace")

    //await page.keyboard.press("Enter")

    */
})