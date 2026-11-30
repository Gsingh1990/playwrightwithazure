import { expect } from "@playwright/test";
import {Navbar} from "./Navbar.js";

export class Dashboard {
    constructor(page) {
        this.page = page;
        this.productCards = page.locator(".card-body");
        this.addCartButtons = page.getByRole("button", { name: "Add To Cart" });
        this.navbar = new Navbar(page);
    }

    async waitForProductsToLoad() {
        await expect(this.productCards.first()).toBeVisible();
    }

    async addProductToCart(productName) {
        await this.productCards.filter({ hasText: productName })
            .getByRole("button", { name: "Add To Cart" })
            .click();
    }
}