const {test, expect}=require("@playwright/test")


test("Verify File Upload", async function ({page}) {

    await page.goto("https://the-internet.herokuapp.com/upload")

    await page.locator("#file-upload").setInputFiles("./uploadfiles/IMG-20190228-112520.jpg");

    await page.locator("#file-submit").click();

    expect (await page.locator("//h3")).toHaveText("File Uploaded!")
    
})