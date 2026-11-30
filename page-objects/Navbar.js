import {Cart} from "./Cart.js";
import {MyOrders} from "./MyOrders.js";

export class Navbar {
    constructor(page) {
        this.page = page;
        this.cartButton = page.getByRole("list").getByRole("button", { name: "Cart" });
        this.homeButton = page.getByRole("button", { name: "HOME" });
        this.ordersButton = page.getByRole("button", { name: "ORDERS" });
        this.signOutButton = page.getByRole("button", { name: "Sign Out" });
    }

    async goToCart() {
        await this.cartButton.click();
        return new Cart(this.page);
    }

    async goToOrders() {
        await this.ordersButton.click();
        return new MyOrders(this.page);
    }
}