import { test as base, expect, request } from '@playwright/test';
import { APIUtils } from '../utils/APIUtils';

const loginPayload = {
    userEmail: "gourav16789@gmail.com",
    userPassword: "Test@123",
};

/**
 * @typedef {import('@playwright/test').PlaywrightTestArgs &
 *   import('@playwright/test').PlaywrightTestOptions & {
 *     loggedInPage: import('@playwright/test').Page,
 *     apiContext: import('@playwright/test').APIRequestContext,
 *     apiContextEvent: import('@playwright/test').APIRequestContext,
 *     createOrderId: string
 *   }} CustomTestArgs
 */
/**
 * @typedef {import('@playwright/test').PlaywrightWorkerArgs &
 *   import('@playwright/test').PlaywrightWorkerOptions} CustomWorkerArgs
 */

/** @type {import('@playwright/test').TestType<CustomTestArgs, CustomWorkerArgs>} */
export const test = base.extend({
    loggedInPage: async ({ page }, use) => {
        await page.goto("https://rahulshettyacademy.com/client/auth/login");
        await page.locator("#userEmail").fill(loginPayload.userEmail);
        await page.locator("#userPassword").fill(loginPayload.userPassword);
        await page.locator("#login").click();
        await expect(page.locator(".card-body").first()).toBeVisible();
        await use(page);
    },

    apiContext: async ({ }, use) => {
        const apiContext = await request.newContext({
            baseURL: "https://rahulshettyacademy.com/api/ecom/",
            extraHTTPHeaders: {
                "content-type": "application/json",
            },
        })
        await use(apiContext);
        await apiContext.dispose();
    },

    apiContextEvent: async ({ }, use) => {
        const apiContext = await request.newContext({
            baseURL: "https://api.eventhub.rahulshettyacademy.com/api/",
            extraHTTPHeaders: {
                "content-type": "application/json",
            },
        })
        await use(apiContext);
        await apiContext.dispose();
    },

    createOrderId: async ({ apiContext }, use) => {
        const orderPayLoad = {
            orders: [{ country: "Sweden", productOrderedId: "6960eac0c941646b7a8b3e68" }],
        };
        const apiUtils = await APIUtils.create(apiContext, loginPayload);
        const orderId = await apiUtils.createOrder(orderPayLoad);
        await use(orderId);
    },

    ecomCredentials: loginPayload,
});

export { expect };
