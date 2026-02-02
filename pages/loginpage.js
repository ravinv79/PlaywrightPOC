class LoginPage
{    

    constructor(page)

    {

        this.page=page
        this.username="//input[@name='username']",
        this.password="//input[@name='password']",
        this.signup="//button[@type='submit']"

    }

    async loginToApplication ()
    {
        await this.page.fill(this.username,"Admin")
        await this.page.fill(this.password,"admin123")
        await this.page.click(this.signup)


    }
}

module.exports=LoginPage;