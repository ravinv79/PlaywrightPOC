const {test, expect}=require("@playwright/test")

test("Working with Load State", async ({page})=>
    
    {
        await page.goto("https://freelance-learn-automation.vercel.app/signup")

        await page.waitForLoadState("networkidle")

        const count=await page.locator("//input[@type='checkbox']").count()

        expect(count).toBe(3)
    }
)
