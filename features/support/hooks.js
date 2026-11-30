import { Before, After, BeforeStep, AfterStep, Status } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";

Before(async function () {
    const browser = await chromium.launch({
        headless: false,
    });
    this.page = await browser.newPage();
});

After(async function () {
    console.log("After scenario hook");
});

BeforeStep(async function () {
    console.log("Before step hook");
});

AfterStep(async function ({ result }) {
    if (result?.status === Status.FAILED) {
        const screenshot = await this.page.screenshot({
            path: "screenshots/image.png",
        });

        this.attach(screenshot, "image/png");
    }
});