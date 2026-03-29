import {BasePage} from "./basePage.page";
import {expect, Page} from "@playwright/test";

export class WelcomePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async isExpectedPage() {
        const welcomeHeadline = this.page.locator('.container h2')
        await expect(welcomeHeadline).toBeVisible();
        await expect(welcomeHeadline).toHaveText('Welcome');

        const petImage = this.page.locator('img.img-responsive');
        await expect(petImage).toBeVisible();
        await expect(petImage).toHaveAttribute('src', '/resources/images/pets.png');

    }

    async validateStructure() {
        await this.navBar.isComponentAvailable();
    }
}
