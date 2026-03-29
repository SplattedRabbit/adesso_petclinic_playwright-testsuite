import {BasePage} from "../basePage.page";
import {expect, Locator, Page} from "@playwright/test";
import {AddNewOwnerPage} from "./createNewOwnerPage.page";
import {OwnerDetailsPage} from "./ownerDetailsPage.page";
import {OwnersOverviewPage} from "./ownersOverviewPage.page";
export class OwnersPage extends BasePage {
    private searchForm: Locator;

    constructor(page: Page) {
        super(page);
        this.searchForm = this.page.locator('#search-owner-form');
    }

    async isExpectedPage() {
        await expect(this.page.locator('h2')).toHaveText('Find Owners');
        await expect(this.searchForm).toBeVisible();

        const buttons = this.page.locator('.btn.btn-primary');
        await expect(buttons).toHaveCount(2);
        await expect(buttons).toHaveText(['Find Owner', 'Add Owner']);
    }

    async validateStructure() {
        await this.navBar.isComponentAvailable()
    }

    // This method is the search method for working owners since it validates that the user was found and the information dashboard was opened
    async searchForUnqiueOwner(owner: string) {
        await this.searchForm.locator('input#lastName').fill(owner);
        await this.searchForm.getByRole('button', {name: 'Find Owner'}).click();
        await expect(this.page.locator('.container', {hasText: 'Owner Information'})).toBeVisible()
        return new OwnerDetailsPage(this.page);
    }

    async searchForMultipleResults(owner: string){
        await this.searchForm.locator('input#lastName').fill(owner);
        await this.searchForm.getByRole('button', {name: 'Find Owner'}).click();
        return new OwnersOverviewPage(this.page)
    }

    // This method is used only to validate errorstates like non existing owner or inputerrors
    async searchOwnerForFailure(owner: string) {
        await this.searchForm.locator('input#lastName').fill(owner);
        await this.searchForm.getByRole('button', {name: 'Find Owner'}).click();
    }

    async openAddNewOwnerPage() {
        await this.page.locator('.btn-primary', {hasText: 'Add Owner'}).click();
        return new AddNewOwnerPage(this.page);
    }
}
