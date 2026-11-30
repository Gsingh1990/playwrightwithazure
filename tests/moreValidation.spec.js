import { test, expect } from "@playwright/test";

test("@Web more validation", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await expect(
    page.getByRole("textbox", { name: "Hide/Show Example" }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Hide' }).click();
  await expect(
    page.getByRole("textbox", { name: "Hide/Show Example" }),
  ).toBeHidden();

  page.on('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Confirm' }).click();

  const frame = page.frameLocator('#courses-iframe');
  await frame.getByRole('link', { name: 'All Access Plan' }).click();
  const numOfSubs = await frame.locator('.text  > h2').textContent();
  console.log(numOfSubs?.split(' ')[1]);
});

test("@Web screenshot and visual comparison", async ({ page }) => {
  await page.goto("https://www.flightaware.com/");
  await expect(page.locator("[data-testid=log-in]")).toBeVisible();
  //await expect(page).toHaveScreenshot("flightaware.png", { fullPage: true });
  expect(await page.screenshot({
    fullPage: true
  })).toMatchSnapshot("flightaware.png");
});
