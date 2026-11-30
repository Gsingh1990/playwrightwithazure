import { ConfirmOrder } from "./ConfirmOrder.js";
export class Checkout {
    constructor(page) {
        this.page = page;
        this.countryInput = page
            .locator("[placeholder*= Country]");
        this.suggestedCountries = page.locator(".ta-results");
        this.purchaseButton = page.locator(".action__submit");
    }

    async selectCountry(keyword, countryName) {
        await this.countryInput.pressSequentially(keyword, { delay: 100 });
        await this.suggestedCountries.waitFor();
        const countryOption = this.suggestedCountries.locator(`button:has-text("${countryName}")`);
        await countryOption.click();
    }

    async submitOrder() {
        await this.purchaseButton.click();
        return new ConfirmOrder(this.page);
    }
}