export class MyOrders {
    constructor(page) {
        this.page = page;
        this.orderRows = page.locator("tbody > tr");
        this.orderIdColumn = page.locator("th");
        this.viewButtons = page.getByRole("button", { name: "View" });
    }

    async viewOrderById(orderId) {
        const orderRow = this.orderRows.filter({ has: this.orderIdColumn.filter({ hasText: orderId }) });
        await orderRow.locator("button:has-text('View')").click();
    }
}