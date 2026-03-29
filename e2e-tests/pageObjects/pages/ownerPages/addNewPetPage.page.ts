import {BasePage} from "../basePage.page";
import {expect, Locator, Page} from "@playwright/test";
import {Pet} from "../../../types/owner.types";

export class AddNewPetPage extends BasePage{
    private formGroupContainer: Locator;
    constructor(page: Page) {
        super(page);
        this.formGroupContainer = this.page.locator('.form-group');
    }

    async isExpectedPage() {
        await expect(this.page.locator('h2')).toHaveText('New Pet')
    }

    async validateStructure() {
        await this.navBar.isComponentAvailable();
        await expect(this.formGroupContainer.locator('[for="name"]', {hasText: 'Name'})).toBeVisible();
        await expect(this.formGroupContainer.locator('[for="birthDate"]', {hasText: 'Birth Date'})).toBeVisible();
        await expect(this.formGroupContainer.locator('[for="type"]', {hasText: 'Type'})).toBeVisible();
        await expect(this.formGroupContainer.locator('.btn-primary', {hasText: 'Add Pet'})).toBeVisible();
    }

    /**
     @param newPet
     @param dateOption → default is true to always add runId identifier to a new pet, false should only be used for specific testcases
     */
    async addNewPetToOwner(newPet: Pet, dateOption: boolean = true){
        let newPetName = newPet.name
        if(dateOption){
            const runId = Date.now().toString().slice(-4);
            newPetName = newPet.name + `_${runId}`
        }
        await this.enterNewPetName(newPetName)
        await this.enterNewPetBirthdate(newPet.birthdate)
        await this.enterNewPetType(newPet.type);
        await this.page.locator('.btn-primary', {hasText: 'Add Pet'}).click();
    }

    private async enterNewPetName(petName: string){
        await this.page.locator('input#name').fill(petName);
    }

    private async enterNewPetBirthdate(petBirthdate: string){
        await this.page.locator('input[type="date"]').fill(petBirthdate);
    }

    private async enterNewPetType(petType: string){
        await this.page.locator('select#type').selectOption(petType);
    }

    async isPetCreatedSuccessfully(){
        await expect(this.page.locator('#success-message', {hasText: 'Pet has been Added'})).toBeVisible();
    }

    async inputDateIsInvalid(){
        await expect(this.page.locator('.help-inline', {hasText: 'invalid Date'})).toBeVisible();
    }

    async nameAlreadyExists(){
        await expect(this.page.locator('.help-inline', {hasText: 'is already in use'})).toBeVisible();
    }

    async emptyPetNameIsInvalid(){
        await expect(this.page.locator('.help-inline', {hasText: 'is required'})).toBeVisible();
    }
}
