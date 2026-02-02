const {test, expect}=require("@playwright/test")


test("Handling of Multiple Tabs", async({browser})=>{

    const comtext=await browser.newContext()

    const page=await context.newPgae();

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    const [newpage]=await Promise.all
        {
            [
                context.waitForEven("page"),

                page.locator("(//a[contains(@href,'facebook')])[1]").click()                
            ]

        }
        
    }

)