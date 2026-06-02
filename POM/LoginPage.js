class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.login = page.getByRole("button", { name: 'Login' });
        this.wait = page.locator(".inventory_item").first()
    }

    async goTo() {
        await this.page.goto("https://www.saucedemo.com/");
    }

    async validLogin(userName, password) {
        await this.username.fill(userName);
        await this.password.fill(password);
        await this.login.click();
        await this.wait.waitFor();
    }

}
module.exports = { LoginPage };