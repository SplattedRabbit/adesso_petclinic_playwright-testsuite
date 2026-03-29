import {BasePage} from "../basePage.page";
import {expect, Page} from "@playwright/test";
import {Owner} from "../../../types/owner.types";


export class AddNewOwnerPage extends BasePage{
    constructor(page: Page) {
        super(page);
    }

    private submitButton = this.page.locator('[type="submit"]', {hasText: 'Add Owner'});

    async isExpectedPage() {
        await expect(this.page.locator('#add-owner-form')).toBeVisible();
    }

    async validateStructure() {
        await this.navBar.isComponentAvailable()
        await expect(this.submitButton).toBeVisible();
    }

    async addNewOwner(owner: Owner){
        await this.page.locator('input#firstName').fill(owner.firstName)
        await this.page.locator('input#lastName').fill(owner.lastName)
        await this.page.locator('input#address').fill(owner.address.street)
        await this.page.locator('input#city').fill(owner.address.city)
        await this.page.locator('input#telephone').fill(owner.phone)
        await this.submitButton.click()
    }

    async isOwnerCreatedSuccessfully(){
        await expect(this.page.locator('#success-message', {hasText: "New Owner Created"})).toBeVisible();
    }

    async validateInconsistentDataInput(owner: Owner) {
        await this.submitButton.click();
        await expect(this.page.locator('.form-group.has-error')).toHaveCount(5);
        await expect(this.page.locator('.form-group.has-error .help-inline').nth(0)).toContainText('must not be blank');

        await this.fillFieldAndAssertErrors('input#firstName', owner.firstName, 4);
        await this.fillFieldAndAssertErrors('input#lastName', owner.lastName, 3);
        await this.fillFieldAndAssertErrors('input#address', owner.address.street, 2);
        await this.fillFieldAndAssertErrors('input#city', owner.address.city, 1);

        await this.page.locator('input#telephone').fill(owner.phone + '66');
        await this.submitButton.click();
        await expect(this.page.locator('.form-group.has-error')).toHaveCount(1);
        await expect(this.page.locator('.form-group.has-error .help-inline')).toContainText('Telephone must be a 10-digit number');
    }

    private async fillFieldAndAssertErrors(
        locator: string,
        value: string,
        expectedErrors: number,
        expectedMessage: string = 'must not be blank'
    ) {
        const fieldName = locator.replace('input#', '');
        const fieldError = this.page.locator('.has-error')
            .filter({ has: this.page.locator(`[for="${fieldName}"]`) })
            .locator('.help-inline');

        await expect(fieldError).toContainText(expectedMessage);

        await this.page.locator(locator).fill(value);
        await this.submitButton.click();

        await expect(this.page.locator('.form-group.has-error')).toHaveCount(expectedErrors);
        await expect(fieldError).toHaveCount(0);
    }

    async getTelephoneErrors(){
        const errors =  await this.page.locator('.has-error').filter({ has: this.page.locator('[for="telephone"]') }).locator('.help-inline').innerText();
        return errors.split('\n');
    }

    async submitForm() {
        await this.submitButton.click();
    }
}
