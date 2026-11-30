import { Navbar } from "./Navbar.js";
import { expect } from "@playwright/test";

export class ConfirmOrder {
    constructor(page) {
        this.page = page;
        this.successMessage = page.locator(".hero-primary");
        this.orderIdLabel = page.locator("label.ng-star-inserted");
        this.navbar = new Navbar(page);
    }

    async verifySuccessMessage(expectedMessage) {
        await expect(this.successMessage).toContainText(expectedMessage);
    }

    async getOrderId() {
        const orderId = await this.orderIdLabel.textContent();
        return orderId?.split("|")[1].trim();
    }
}