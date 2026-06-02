const { expect } = require("@playwright/test");

class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItem = page.locator(".cart_item_label");
        this.productName = page.locator("[data-test='inventory-item-name']");
        this.checkoutBtn = page.locator("#checkout");

    }

    async verifyProductInCart(productName) {
        await this.cartItem.waitFor();
        await expect(this.cartItem).toBeVisible();
        await expect(this.productName).toHaveText(productName);
        await this.checkoutBtn.click();

    }

}
module.exports = { CartPage };