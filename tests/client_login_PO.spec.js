import { test, expect } from "../fixture/fixtures.js";
import { Login } from "../page-objects/Login.js";

test("@Web client app login", async ({ page, ecomCredentials }) => {
    const login = new Login(page);
    await login.gotoLoginPage();
    const dashboard = await login.login(ecomCredentials.userEmail, ecomCredentials.userPassword);
    await dashboard.waitForProductsToLoad();
    const productName = "ZARA COAT 3";
    await dashboard.addProductToCart(productName);
    const cartPage = await dashboard.navbar.goToCart();
    await cartPage.waitForCartPageToLoad();
    await cartPage.verifyProductInCart(productName);
    const checkoutPage = await cartPage.goToCheckout();
    await checkoutPage.selectCountry("sw", "Sweden");
    const confirmOrderPage = await checkoutPage.submitOrder();
    await confirmOrderPage.verifySuccessMessage("Thankyou for the order.");
    const orderId = await confirmOrderPage.getOrderId();
    const myOrdersPage = await confirmOrderPage.navbar.goToOrders();
    await myOrdersPage.viewOrderById(orderId);
});