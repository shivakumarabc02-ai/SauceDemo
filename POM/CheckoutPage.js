class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.firstName = page.locator("#first-name");
        this.lastName = page.locator("#last-name");
        this.postalCode = page.locator("#postal-code");
        this.continueBtn = page.locator("[data-test*='continue']");
    }

    async CheckoutInformation(firstname, lastname, postalcode) {
        await this.firstName.fill(firstname);
        await this.lastName.fill(lastname);
        await this.postalCode.fill(postalcode);
        await this.continueBtn.click();
    }
}

module.exports = { CheckoutPage };
