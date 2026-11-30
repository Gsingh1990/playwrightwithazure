import { expect } from "@playwright/test";
import { Dashboard } from "./Dashboard.js";

export class Login {
    constructor(page) {
        this.page = page;
        this.emailInput = page.locator("#userEmail");
        this.passwordInput = page.locator("#userPassword");
        this.loginButton = page.locator("#login");
        this.loginErrorMessage = page.locator("#toast-container");
    }

    async login(userEmail, userPassword) {
        await this.emailInput.fill(userEmail);
        await this.passwordInput.fill(userPassword);
        await this.loginButton.click();
        return new Dashboard(this.page);
    }

    async gotoLoginPage() {
        await this.page.goto("https://rahulshettyacademy.com/client/auth/login");
    }

    async verifyLoginFailed() {
        await expect(this.loginErrorMessage).toContainText("Incorrect email or password.");
    }
}