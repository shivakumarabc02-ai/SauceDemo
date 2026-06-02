const { expect } = require("@playwright/test");

class OverviewPage {
    constructor(page) {
        this.page = page;
        this.productname = page.locator("[data-test*='inventory-item-name']");
        this.paymentInfo = page.locator(".summary_value_label").first();
        this.shippingInfo = page.locator(".summary_value_label").last();
    }
    async overview(expectedProduct) {
        await expect(this.productname).toHaveText(expectedProduct);
        const paymentInfo = await this.paymentInfo.textContent();
        const shippingInfo = await this.shippingInfo.textContent();

        console.log("Payment :", paymentInfo);
        console.log("ShippingInfo :", shippingInfo)
    }
}
module.exports = { OverviewPage };