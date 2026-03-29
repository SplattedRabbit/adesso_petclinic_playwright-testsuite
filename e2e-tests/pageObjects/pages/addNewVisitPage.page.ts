import {BasePage} from "./basePage.page";
import {expect, Page} from "@playwright/test";
import {Owner} from "../../types/owner.types";
import {Visit} from "../../types/visit.types";
import {OwnerDetailsPage} from "./ownerPages/ownerDetailsPage.page";

export class AddNewVisitPage extends BasePage{
    constructor(page: Page) {
        super(page);
    }

    async isExpectedPage() {
        await expect(this.page.locator('h2', {hasText: 'New Visit'})).toBeVisible();
        await this.navBar.isComponentAvailable();
    }

    async validateStructure() {
        await expect(this.page.locator('.btn-primary', {hasText: 'Add Visit'})).toBeVisible();
        await expect(this.page.locator('b', {hasText: 'Previous Visits'})).toBeVisible();
        await expect(this.page.getByRole('columnheader', { name: 'Date', exact: true })).toBeVisible();
        await expect(this.page.getByRole('columnheader', { name: 'Description', exact: true })).toBeVisible()
    }

    async validatePetData(owner: Owner, petName: string) {
        const petData = owner.pets[petName];
        const petTable = this.page.locator('table.table-striped').filter({
            has: this.page.getByRole('columnheader', { name: 'Name' })
        });

        await expect(petTable.getByRole('cell', { name: petName, exact: true })).toBeVisible();
        await expect(petTable.getByRole('cell', { name: petData.birthdate })).toBeVisible();
        await expect(petTable.getByRole('cell', { name: petData.type })).toBeVisible();
    }

    async addNewVisitToPet(visitData: Visit){
        await this.fillVisitDate(visitData.date);
        await this.fillVisitDescription(visitData.description)
        await this.page.locator('.btn-primary', {hasText: 'Add Visit'}).click();
        return new OwnerDetailsPage(this.page);
    }

    async addNoVisitDescription(){
        await this.page.locator('input[type="text"]#description').fill('')
        await this.page.locator('.btn-primary', {hasText: 'Add Visit'}).click();
    }

    async clearVisitDate(visitData: Visit){
        await this.page.locator('input[type="date"]#date').clear();
        expect(await this.page.locator('input[type="date"]#date').inputValue()).toEqual(visitData.date)
    }

    async fillVisitDate(visitDate: string){
        await this.page.locator('input[type="date"]#date').fill(visitDate.toString())
    }

    async fillVisitDescription(visitDescription: string){
        await this.page.locator('input[type="text"]#description').fill(visitDescription)
    }

    async validateEmptyFields(visitData: Visit){
        // as stated in README.ME the date can be empty and still saved. Although it is unpleasent behaviour the tests were design to succeed
        expect(await this.page.locator('input[type="date"]#date').textContent()).toEqual(visitData.date)
        await expect(this.page.locator('.has-feedback .form-group').first()).not.toHaveClass!('has-error')
        await expect(this.page.locator('.has-error .help-inline', {hasText: 'must not be blank'})).toBeVisible();
    }


}
