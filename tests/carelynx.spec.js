
const{test,expect} = require('@playwright/test')

test("Verify Carelynx application", async ({page})  => {

    await page.goto("")

    const url=await page.url

    console.log("Title of the page"+url)

    const title=await page.title()

    console.log("Title is "+title)

    await expect(page).toHaveTitle("Welcome to CareLynx")
    
})