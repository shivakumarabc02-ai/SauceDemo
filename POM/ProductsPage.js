class ProductsPage {
    constructor(page) {
        this.page = page;
        this.titles = page.locator(".inventory_item_name");
        this.scan = page.locator(".inventory_item")
        this.cart = page.locator(".shopping_cart_link");

    }

    async SearchProduct(productName) {
        const titles = await this.titles.allTextContents();
        console.log(titles);
        await this.scan.filter({ hasText: productName }).getByRole("button", { name: "Add to cart" }).click();
        await this.cart.click();

    }
}
module.exports = { ProductsPage };