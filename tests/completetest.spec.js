const { test, expect } = require("@playwright/test");

test("End to End testing", async ({ page }) => {

    const products = page.locator(".inventory_item_label");
    const productName = page.locator("Test.allTheThings() T-Shirt (Red)");
    await page.goto("https://www.saucedemo.com/");

    //Login Page
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.getByRole("button", { name: 'Login' }).click();
    await page.locator(".inventory_item").first().waitFor();
    const titles = await page.locator(".inventory_item_name").allTextContents();
    console.log(titles);

    await page.locator(".inventory_item").filter({ hasText: productName }).getByRole("button", { name: "Add to cart" }).click();
    await page.locator(".shopping_cart_link").click();

    //Cart page
    await page.locator(".cart_item_label").waitFor();
    await expect(page.locator("[data-test='inventory-item-name']")).toHaveText("Test.allTheThings() T-Shirt (Red)");
    await page.locator("#checkout").click();

    //Checkout page
    await page.locator("#first-name").fill("Virat");
    await page.locator("#last-name").fill("Kohli");
    await page.locator("#postal-code").fill("560096");
    await page.locator("[data-test*='continue']").click();

    // Overview page
    await expect(page.locator("[data-test*='inventory-item-name']")).toHaveText("Test.allTheThings() T-Shirt (Red)");
    const paymentInfo = await page.locator(".summary_value_label").first().textContent();
    const shippingIngo = await page.locator(".summary_value_label").last().textContent();
    console.log(paymentInfo, shippingIngo);

});



