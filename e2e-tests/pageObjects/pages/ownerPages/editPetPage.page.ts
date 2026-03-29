import {BasePage} from "../basePage.page";
import {expect, Page} from "@playwright/test";

export class EditPetPage extends BasePage{
    constructor(page: Page) {
        super(page);
    }

    async isExpectedPage() {
        await expect(this.page.locator('h2', {hasText: 'Pet'})).toBeVisible()
    }

    async validateStructure() {
        await expect(this.page.locator('h2', {hasText: 'Pet'})).toBeVisible()
        await expect(this.page.locator('select#type')).toBeVisible();
        await expect(this.page.getByRole('button', {name: 'Update Pet'})).toBeVisible()
    }

    async editPetName(newPetName: string){
        const runId = Date.now().toString().slice(-4);
        const petIdentifier = newPetName + `_${runId}`
        await this.page.locator('input#name').fill(petIdentifier);
        await this.page.getByRole('button', {name: 'Update Pet'}).click()
    }
}
