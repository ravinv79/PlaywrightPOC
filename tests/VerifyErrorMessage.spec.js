
const {test,expect}=require('@playwright/test')

test("Verify Error Message", async function({page})

{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill("Admin")

    await page.getByPlaceholder("Password").fill("admin123qqqq")

    await page.locator("//button[@type='submit']").click()

    const errormessage = await page.locator("//p[contains(@class,'oxd-alert-content-text')]").textContent()

    console.log("Error Message is "+ errormessage);

    expect (errormessage.includes("Invalid")).toBeTruthy()

    expect (errormessage==="Invalid credential").toBeTruthy()

 
}


)