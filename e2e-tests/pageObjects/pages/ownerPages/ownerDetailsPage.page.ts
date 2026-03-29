import {BasePage} from "../basePage.page";
import {expect, Page} from "@playwright/test";
import {AddNewPetPage} from "./addNewPetPage.page";
import {Owner} from "../../../types/owner.types";
import {AddNewVisitPage} from "../addNewVisitPage.page";
import {Visit} from "../../../types/visit.types";
import {EditPetPage} from "./editPetPage.page";

export class OwnerDetailsPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async isExpectedPage() {
        await expect(this.page.locator('h2',{hasText: 'Owner Information'})).toBeVisible();
    }

    async validateStructure() {
        await expect(this.page.locator('.btn-primary',{hasText: 'Edit Owner'})).toBeVisible();
        await expect(this.page.locator('.btn-primary',{hasText: 'Add New Pet'})).toBeVisible();
    }

    async validateOwnerData(owner: Owner) {
        await expect(this.page.locator('tr', {hasText: 'Name'}).locator('td b')).toHaveText(owner.firstName + " " + owner.lastName);
        await expect(this.page.locator('tr', {hasText: 'Address'}).locator('td')).toHaveText(owner.address.street);
        await expect(this.page.locator('tr', {hasText: 'City'}).locator('td')).toHaveText(owner.address.city);
        await expect(this.page.locator('tr', {hasText: 'Telephone'}).locator('td')).toHaveText(owner.phone);
    }

    async validatePetData(owner: Owner) {
        const petData = Object.values(owner.pets);
        for (const pet of petData) {
            const petContainer = this.getSpecificPetDataContainer(pet.name)
            await expect(petContainer.locator('dt', {hasText: 'Birth Date'}).locator('+ dd')).toHaveText(pet.birthdate);
            await expect(petContainer.locator('dt', {hasText: 'Type'}).locator('+ dd')).toHaveText(pet.type);
        }
    }

    async validateVisits(petName: string, visit: Visit) {
        const petOverviewContainer = this.getSpecificPetOverviewContainer(petName);
        const visitsTable = petOverviewContainer.locator('table.table-condensed');

        const visitRow = visitsTable.locator('tr')
            .filter({ has: this.page.locator('td', {hasText: visit.date}) })
            .filter({ has: this.page.locator('td', {hasText: visit.description}) })
            .first();

        await expect(visitRow).toBeVisible();
    }

    private getSpecificPetDataContainer(petName: string) {
        return this.page.locator('td[valign="top"] dl.dl-horizontal')
            .filter({has: this.page.locator('dd').getByText(petName, {exact: true})});
    }

    private getSpecificPetOverviewContainer(petName: string) {
        return this.page.locator('tr')
            .filter({has: this.page.locator('dd').getByText(petName, {exact: true})})
    }

    async validateThatPetExists(petName: string){
        return await this.page.locator('tr')
            .filter({has: this.page.locator('dd').getByText(petName, {exact: true})}).isVisible()
    }


    async openAddNewPetPage() {
        await this.page.locator('.btn-primary', {hasText: 'Add New Pet'}).click();
        return new AddNewPetPage(this.page);
    }

    async openAddVisitPage(petName: string) {
        const petOverviewContainer = this.getSpecificPetOverviewContainer(petName);
        await petOverviewContainer.getByRole('link', {name: 'Add Visit'}).click();
        return new AddNewVisitPage(this.page);
    }

    async openEditPetPage(petName: string){
        const petOverviewContainer = this.getSpecificPetOverviewContainer(petName);
        await petOverviewContainer.getByRole('link', {name: 'Edit Pet'}).click();
        return new EditPetPage(this.page);
    }
}
