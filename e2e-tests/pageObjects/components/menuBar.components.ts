import {BaseComponent} from "./baseComponent.components";
import {expect, Page} from "@playwright/test";


export class MenuBarComponent extends BaseComponent {
    readonly page: Page;


    constructor(page: Page) {
        super();
        this.page = page;

    }

    async isComponentAvailable() {
        const navBar = this.page.locator('.navbar');
        await expect(navBar.locator('.navbar-brand')).toBeVisible();

        const navbarItems = this.page.locator('#main-navbar li');
        await expect(navbarItems).toHaveCount(4);

    }

    async navigateToOwnerPage() {
        await this.page.getByTitle('find owners').click();
    }

    async navigateToVetPage() {
        await this.page.getByTitle('veterinarians').click();
    }

    async navigateToErrorPage() {
        await this.page.locator('.nav-link', {hasText: 'Error'}).click();
    }
}
