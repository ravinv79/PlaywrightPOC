const {test, expect}=require("@playwright/test")


test ("Handling Frames", async ({page})=>
    {

        await page.goto("https://docs.oracle.com/javase/8/docs/api/")

        const abcd=await page.frameLocator("//frame[@name='packageListFrame']")

        await abcd.locator("//a[text()='java.applet']").click()

        await page.pause()

    })