import {BasePage} from "./basePage.page";
import {expect, Page} from "@playwright/test";

export class VetOverviewPage extends BasePage{
    constructor(page: Page) {
        super(page);
    }

    async isExpectedPage() {
        await expect(this.page.locator('h2', {hasText: 'Veterinarians'})).toBeVisible();
    }

    async validateStructure() {
         await this.navBar.isComponentAvailable();
         await expect(this.page.locator('table#vets')).toBeVisible();
    }
}
