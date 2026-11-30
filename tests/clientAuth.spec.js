import { test, expect } from "@playwright/test";
import { error } from "node:console";

test("@Web client app login", async ({ page }) => {
  const userEmail = "gourav16789@gmail.com";
  await page.goto("https://rahulshettyacademy.com/client/auth/login");
  const productName = "ZARA COAT 3";
  await page.locator("#userEmail").fill(userEmail);
  await page.locator("#userPassword").fill("Test@123");
  await page.locator("#login").click();
  await page.waitForSelector(".card");
  const products = page.locator(".card-body");
  await expect(products.first()).toBeVisible();
  const productCount = await products.count();
  for (let i = 0; i < productCount; i++) {
    console.log(await products.nth(i).locator("b").textContent());
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      await products.nth(i).locator("button.w-10").click();
      break;
    }
  }
  await page.locator("[routerlink*=cart]").click();
  await expect(page.locator(".cart li h3").last()).toBeVisible();
  await expect(page.locator(".cart li h3").last()).toHaveText(productName);
  await page.locator(".subtotal .btn-primary").click();
  await page
    .locator("[placeholder*= Country]")
    .pressSequentially("ind", { delay: 150 });
  await expect(page.locator(".ta-results button").last()).toBeVisible();
  const searchCount = await page.locator(".ta-results button").count();
  for (let i = 0; i < searchCount; i++) {
    const searchText = await page
      .locator(".ta-results button")
      .nth(i)
      .textContent();
    /* if(!searchText){
        throw new Error('search text is not present');
    } */
    if (searchText?.toLowerCase().trim() === "india") {
      await page.locator(".ta-results button").nth(i).click();
      break;
    }
  }
  await expect(page.locator(".user__name > label")).toHaveText(userEmail);
  await page.locator(".action__submit").click();
  await expect(page.locator(".hero-primary")).toContainText(
    "Thankyou for the order.",
  );
  const orderId = await page.locator("label.ng-star-inserted").textContent();
  const formattedOrderId = orderId?.split("|")[1].trim();
  console.log("orderId: ", formattedOrderId);
  await page.locator("button[routerlink*=myorders]").click();
  const orderRows = page.locator("tbody > tr");
  await orderRows.first().waitFor();
  const orderRowsCount = await orderRows.count();
  for (let i = 0; i < orderRowsCount; i++) {
    const orderIdText = await orderRows.nth(i).locator("th").textContent();
    if (formattedOrderId === orderIdText?.trim()) {
      await orderRows.nth(i).locator("td > button:has-text('View')").click();
      break;
    }
  }
});

test("@Web special locators", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await page.locator(".form-group > input[name=name]").fill("Gourav");
  //get by label
  await page.getByLabel("Check me out if you Love IceCreams!").click();
  await page.getByLabel("Employed").click();
  await page.getByLabel("Gender").selectOption({ label: "Male" });
  //get by paceholder
  await page.getByPlaceholder("Password").fill("Testtst");
  //get by role
  await page.getByRole("button", { name: "Submit" }).click();
  //get by text
  await expect(
    page.getByText("The Form has been submitted successfully!."),
  ).toBeVisible();

  await page.getByRole("link", { name: "Shop" }).click();
  await expect(page.locator("app-card").first()).toBeVisible();
  await page
    .locator("app-card")
    .filter({ hasText: "iphone" })
    .getByRole("button", { name: "Add" })
    .click();
});

test("@Web client app login refactored with special locators", async ({
  page,
}) => {
  const userEmail = "gourav16789@gmail.com";
  await page.goto("https://rahulshettyacademy.com/client/auth/login");
  const productName = "ZARA COAT 3";
  await page.getByRole("textbox", { name: "Email" }).fill(userEmail);
  await page.getByPlaceholder("enter your passsword").fill("Test@123");
  await page.getByRole("button", { name: "Login" }).click();
  await page.waitForSelector(".card");
  const products = page.locator(".card-body");
  await expect(products.first()).toBeVisible();
  await products
    .filter({ hasText: productName })
    .getByRole("button", { name: "Add To Cart" })
    .click();
  await page.getByRole("button", { name: "Cart" }).first().click();
  await expect(page.getByRole("heading", { name: productName })).toBeVisible();
  page
    .getByRole("listitem")
    .filter({ hasText: productName })
    .getByRole("button", { name: "Buy Now" })
    .click();
  /*   await page
    .locator("[placeholder*= Country]")
    .pressSequentially("ind", { delay: 150 }); */
  await page
    .getByRole("textbox", { name: "Select Country" })
    .pressSequentially("ind", { delay: 150 });
  await page.getByRole("button", { name: "India" }).nth(1).click();
  await expect(page.locator(".user__name > label")).toHaveText(userEmail);
  await page.getByRole('link', {name: 'PLACE ORDER'}).click();
  await expect(page.locator(".hero-primary")).toContainText(
    "Thankyou for the order.",
  );
  const orderId = await page.locator("label.ng-star-inserted").textContent();
  const formattedOrderId = orderId?.split("|")[1].trim();
  console.log("orderId: ", formattedOrderId);
  await page.getByRole('button', {name: 'ORDERS'}).click();
  const orderRows = page.locator("tbody > tr");
  await orderRows.first().waitFor();
  const orderRowsCount = await orderRows.count();
   
  for (let i = 0; i < orderRowsCount; i++) {
    const orderIdText = await orderRows.nth(i).locator("th").textContent();
    if (formattedOrderId === orderIdText?.trim()) {
      await orderRows.nth(i).locator("td > button:has-text('View')").click();
      break;
    }
  }
});
