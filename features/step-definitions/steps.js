import { Given, When, Then } from '@cucumber/cucumber';
import { Login } from "../../page-objects/Login.js";


Given('the user logs in with {string} and {string}', { timeout: 20000 }, async function (username, password) {
    this.login = new Login(this.page);
    await this.login.gotoLoginPage();
    this.dashboard = await this.login.login(username, password);
    await this.dashboard.waitForProductsToLoad();
});

Given('the user logs in with invalid {string} and {string}', { timeout: 20000 }, async function (username, password) {
    this.login = new Login(this.page);
    await this.login.gotoLoginPage();
    this.dashboard = await this.login.login(username, password);
});

When('add {string} to the cart', async function (productName) {
    await this.dashboard.waitForProductsToLoad();
    await this.dashboard.addProductToCart(productName);
});

Then('verify {string} is displayed in the cart', async function (productName) {
    this.cartPage = await this.dashboard.navbar.goToCart();
    await this.cartPage.waitForCartPageToLoad();
    await this.cartPage.verifyProductInCart(productName);
});

When('the user fills all the details and places the order', async function () {
    const checkoutPage = await this.cartPage.goToCheckout();
    await checkoutPage.selectCountry("sw", "Sweden");
    this.confirmOrderPage = await checkoutPage.submitOrder();
});

Then('verify the order is present in the order history page', async function () {
    await this.confirmOrderPage.verifySuccessMessage("Thankyou for the order.");
    const orderId = await this.confirmOrderPage.getOrderId();
    const myOrdersPage = await this.confirmOrderPage.navbar.goToOrders();
    await myOrdersPage.viewOrderById(orderId);
});

Then('verify login failed', async function () {
    await this.login.verifyLoginFailed();
});