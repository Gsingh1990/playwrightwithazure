import { test, expect } from "@playwright/test";

test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const userEmail = "gourav16789@gmail.com";
  await page.goto("https://rahulshettyacademy.com/client/auth/login");
  await page.locator("#userEmail").fill(userEmail);
  await page.locator("#userPassword").fill("Test@123");
  await page.locator("#login").click();
  await expect(page.locator(".card-body").first()).toBeVisible();
  await context.storageState({ path: "state.json" });
 await context.close();
});

test("@Api client app login with storage state", async ({ browser }) => {
  const productName = "ZARA COAT 3";
  const loggedInContext = await browser.newContext({
    storageState: "state.json",
  });
  const loggedInPage = await loggedInContext.newPage();
  await loggedInPage.goto("https://rahulshettyacademy.com/client/");
  const products = loggedInPage.locator(".card-body");
  await expect(products.first()).toBeVisible();
  const productCount = await products.count();
  for (let i = 0; i < productCount; i++) {
    console.log(await products.nth(i).locator("b").textContent());
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      await products.nth(i).locator("button.w-10").click();
      break;
    }
  }
});
