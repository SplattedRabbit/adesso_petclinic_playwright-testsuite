import {BasePage} from "../basePage.page";
import {expect, Page} from "@playwright/test";
import {Owner} from "../../../types/owner.types";
import {OwnerDetailsPage} from "./ownerDetailsPage.page";

export class OwnersOverviewPage extends BasePage{
    constructor(page: Page) {
        super(page);
    }

    async isExpectedPage() {
        await expect(this.page.locator('h2', {hasText: 'Owners'})).toBeVisible();
        await expect(this.page.locator('table#owners')).toBeVisible();
        await expect(this.page.locator('table#owners thead th', {hasText: 'Name'})).toBeVisible();
        await expect(this.page.locator('table#owners thead th', {hasText: 'Address'})).toBeVisible();
        await expect(this.page.locator('table#owners thead th', {hasText: 'City'})).toBeVisible();
        await expect(this.page.locator('table#owners thead th', {hasText: 'Telephone'})).toBeVisible();
    }

    async validateStructure() {
        await this.navBar.isComponentAvailable()
    }

    async validateOwnerInTable(owner: Owner) {
        const tableRows = this.page.locator('table.table tbody tr');
        const row = tableRows.filter({hasText: owner.firstName});

        await expect(row.locator('td').nth(0)).toContainText(`${owner.firstName} ${owner.lastName}`);
        await expect(row.locator('td').nth(1)).toHaveText(owner.address.street);
        await expect(row.locator('td').nth(2)).toHaveText(owner.address.city);
        await expect(row.locator('td').nth(3)).toHaveText(owner.phone);
    }

    async retrieveFirstNamesFromTable(): Promise<string[]> {
        const tableRows = this.page.locator('table.table tbody tr');
        const rowCount = await tableRows.count();
        const firstNames: string[] = [];

        for (let i = 0; i < rowCount; i++) {
            const firstCellText = await tableRows.nth(i).locator('td').first().innerText();
            firstNames.push(firstCellText.split(' ')[0]);
        }
        return firstNames;
    }

    async openOwnerDetailsPage(fullName: string) {
        await this.page.getByRole('link', {name: fullName, exact: true}).click();
        return new OwnerDetailsPage(this.page);
    }
}
