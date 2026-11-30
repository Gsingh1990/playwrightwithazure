import { test, expect, request } from "@playwright/test";
import { APIUtils } from "../utils/APIUtils";

/**
 * @type {APIUtils}
 */
let apiUtils;
/**
 * @type {string | undefined}
 */
let orderId;
const loginPayload = {
  userEmail: "gourav16789@gmail.com",
  userPassword: "Test@123",
};
const orderPayLoad = {
  orders: [{ country: "Sweden", productOrderedId: "6960eac0c941646b7a8b3e68" }],
};

test.beforeAll(async () => {
  const apiRequestContext = await request.newContext({
    baseURL: "https://rahulshettyacademy.com/api/ecom/",
    extraHTTPHeaders: {
      "content-type": "application/json",
    },
  });

  apiUtils = await APIUtils.create(apiRequestContext, loginPayload);

  console.log("check token", apiUtils.token);

  // create order by api

  orderId = await apiUtils.createOrder(orderPayLoad);
});

test("@Api network mocking", async ({
  page,
}) => {
  await page.addInitScript((token) => {
    localStorage.setItem("token", token);
  }, apiUtils.token);
  const userEmail = "gourav16789@gmail.com";
  await page.goto("https://rahulshettyacademy.com/client/");
  const productName = "ZARA COAT 3";
  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async (route) => {
      //const response = await route.fetch();
      await route.fulfill({
        // response,
        status: 200,
        body: JSON.stringify('{"data":[],"message":"No Orders"}'),
      });
    },
  );
  await page.getByRole("button", { name: "ORDERS" }).click();
  await expect(page.locator(".mt-4")).toContainText(
    "You have No Orders to show at this time.",
  );
});
