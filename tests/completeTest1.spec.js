const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../POM/LoginPage");
const { ProductsPage } = require("../POM/ProductsPage");
const { CartPage } = require("../POM/CartPage");
const { CheckoutPage } = require("../POM/CheckoutPage");
const { OverviewPage } = require("../POM/OverviewPage");

test("End to End testing", async ({ page }) => {

    const products = page.locator(".inventory_item_label");
    const productName = "Test.allTheThings() T-Shirt (Red)";
    const firstname = "Virat";
    const lastname = "Kohli";
    const postalcode = "560096";

    const loginPage = new LoginPage(page);
    await loginPage.goTo();
    await loginPage.validLogin("standard_user", "secret_sauce");

    // dashboard Page
    const productpage = new ProductsPage(page);
    await productpage.SearchProduct(productName);

    //Cart page
    const cart = new CartPage(page);
    await cart.verifyProductInCart(productName);

    //Checkout page
    const checkoutpage = new CheckoutPage(page);
    await checkoutpage.CheckoutInformation(firstname, lastname, postalcode);

    // Overview page
    const overviewpage = new OverviewPage(page);
    await overviewpage.overview("Test.allTheThings() T-Shirt (Red)");

});



