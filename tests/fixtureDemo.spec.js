// @ts-check
import { test, expect } from '../fixture/fixtures';

test("@Web fixture demo", async ({ loggedInPage, createOrderId }) => {
    await loggedInPage.getByRole("button", { name: "ORDERS" }).click();
    const orderRows = loggedInPage.locator("tbody > tr");
    await expect(loggedInPage.getByText(createOrderId)).toBeVisible();
})