
const {test, expect}=require("@playwright/test");

test("Verify handling of Auto Suggestions", async ({page})=>{

await page.goto("https://www.google.com/")

await page.locator("textarea[name='q']").fill("Playwright")

await page.waitForSelector("//li[@role='presentation']")

await page.keyboard.press("ArrowDown")

await page.keyboard.press("ArrowDown")

await page.keyboard.press("Enter")


})