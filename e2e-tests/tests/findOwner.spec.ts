import {getTestData} from "../getTestData";
import {expect, test} from "../fixtures";

/*
    The assertions in form of expect() are built into the validationlogic on the pageobject
    This is specifically and intentionally not true for negative or edgecase tests
*/

test.describe('Tests revolving around the owner search functionality', () => {
    test('Happy path to find a specific owner and validate Data', async ({ownersPage}) => {
        const ownerGeorge = getTestData('owners.json')["George"]
        const ownersDetailpage = await ownersPage.searchForUnqiueOwner(ownerGeorge.lastName)

        await ownersDetailpage.validateOwnerData(ownerGeorge)
        await ownersDetailpage.validatePetData(ownerGeorge);
    })

    test('Search for name that gets multiple results', async ({ownersPage}) => {
        const ownersOverviewPage = await ownersPage.searchForMultipleResults('Davis');
        const firstNames = await ownersOverviewPage.retrieveFirstNamesFromTable()
        for(const firstName of firstNames){
            const owner = getTestData('owners.json')[firstName];
            if (!owner) {
                throw new Error(`No test data found for owner with first name: "${firstName}"`);
            }
            await ownersOverviewPage.validateOwnerInTable(owner);
        }
    })

    test('negative tests for input errors and invalid data', async ({page, ownersPage}) => {
        await test.step('Non existing user', async () => {
            await ownersPage.searchOwnerForFailure('Steven');
            await expect(page.locator('.help-inline')).toHaveText('has not been found')
        })

        await test.step('Inserting name with more than 80 chars', async () => {
            const nameToLong = 'iznmomvporiwtkvorouwpdqrbqvdtgnrawvvfhabjkdozomlqvoaozpubjflfwrpggjtdnoumcbjchawxxrhavct'
            await ownersPage.searchOwnerForFailure(nameToLong);
            await expect(page.locator('.help-inline')).toHaveText('has not been found')
        })

        await test.step('Inserting more than 80 chars by typing', async () => {
            const input = page.locator('input[maxlength="80"]');
            await expect(input).toHaveAttribute('maxlength', '80');

            await page.locator('input#lastName').clear();
            await input.fill('A'.repeat(100));
            const value = await input.inputValue();
            expect(value.length).toBe(80);
        })
    })
})
