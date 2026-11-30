import { expect } from "@playwright/test";
export class APIUtils {
  /**
     * @param {import("playwright-core").APIRequestContext} apiContext
     * @param {{ userEmail: string; userPassword: string; }} loginPayload
     */
  constructor(apiContext, loginPayload) {
    this.apiContext = apiContext;
    this.loginPayload = loginPayload;
    this.token = null;
  }

  /**
     * @param {import("playwright-core").APIRequestContext} apiContext
     * @param {{ userEmail: string; userPassword: string; }} loginPayload
     */
  static async create(apiContext, loginPayload){
    const apiUtils = new APIUtils(apiContext, loginPayload);
    apiUtils.token = await apiUtils.getToken();
    return apiUtils;
  }

  async getToken() {
    const loginResponse = await this.apiContext.post("auth/login", {
      data: this.loginPayload,
    });
    expect(loginResponse.status()).toBe(200);
    const loginResponseBody = await loginResponse.json();
    return loginResponseBody.token;
  }

  /**
     * @param {{ orders: { country: string; productOrderedId: string; }[]; }} orderPayLoad
     */
  async createOrder(orderPayLoad){
    const createOrderResponse = await this.apiContext.post(
    "order/create-order",
    {
      data: orderPayLoad,
      headers: {
        'authorization': this.token,
      },
    },
  );
  expect(createOrderResponse.status()).toBe(201);
  const createOrderResponseJson = await createOrderResponse.json();
  return String(createOrderResponseJson.orders[0]);
  }
}
