import {expect} from "@playwright/test";
import {Checkout} from "./Checkout.js";

export class Cart {
    constructor(page) {
        this.page = page;
        this.cartItems = page.locator(".items");
        this.checkoutButton = page.getByRole("button", { name: "Checkout" });
        this.continueShoppingButton = page.getByRole("button", { name: "Continue Shopping" });
    }

    async waitForCartPageToLoad() {
        await expect(this.continueShoppingButton).toBeVisible();
    }

    async verifyProductInCart(productName) {
        await expect(this.cartItems.filter({ hasText: productName })).toBeVisible();
    }

    async goToCheckout() {
        await this.checkoutButton.click();
        return new Checkout(this.page);
    }
}