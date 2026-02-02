const {test, expect}=require("@playwright/test")
const Loginpage=require("../pages/loginpage")


test("Login To the applcation using POM", async ({page})=>
{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    const loginpage=new Loginpage(page)

    //await page.waitForTimeout(5000)

    await loginpage.loginToApplication()

});