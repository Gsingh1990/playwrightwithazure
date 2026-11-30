// @ts-check
import { test, expect } from '@playwright/test';

test("ui basic tests", async ({ page }) => {
    await page.goto("https://playwright.dev/");
});

test('@Web basic test', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/#');
    const title = await page.title();
    console.log(title);
    const username = page.locator("#username");
    const signInButton = page.locator("#signInBtn");
    await username.fill("rahulshetty");
    await page.locator("#password").fill("Learning@830$3mK2");
    await signInButton.click();
    await expect(page.locator(".alert-danger")).toBeVisible();
    await expect(page.locator(".alert-danger")).toHaveText("Incorrect username/password.");
    await username.fill("rahulshettyacademy");
    await signInButton.click();
    console.log(await page.locator(".card-body a").first().textContent()); // first product
    console.log(await page.locator(".card-body a").nth(1).textContent()); // second product
});

test('@Web basic ui controls', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/#');
    const title = await page.title();
    const docRequest = page.locator('a.blinkingText').nth(0);
    console.log(title);
    const username = page.locator("#username");
    const signInButton = page.locator("#signInBtn");
    await username.fill("rahulshettyacademy");
    await page.locator("#password").fill("Learning@830$3mK2");
    await page.locator('select.form-control').selectOption('consult')
    await page.locator('[value=user]').click();
    await page.locator('#okayBtn').click();
    await expect(page.locator('[value=user]')).toBeChecked();
    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked();
    await expect(docRequest).toHaveAttribute('class','blinkingText');
    await expect(docRequest).toHaveCSS('animation', '1s linear infinite blink');
})

test('@Web child window', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/#');
    const docRequest = page.locator('a.blinkingText').nth(0);
    const [newPage] = await Promise.all([context.waitForEvent('page'),
    docRequest.click()]);
    await expect(newPage).toHaveURL('https://rahulshettyacademy.com/documents-request');
    const contactEmail = await newPage.locator('.red a').textContent();
    const domain = contactEmail?.split('@')[1];
    expect(domain).toBeTruthy();
    await page.locator('#username').fill(contactEmail?.split('@')[1] ?? '');
    console.log(await page.locator('#username').inputValue());
})

