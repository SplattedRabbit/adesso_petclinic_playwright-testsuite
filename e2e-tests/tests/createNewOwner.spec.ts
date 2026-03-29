import {test} from "../fixtures";
import {getTestData} from "../getTestData";
import {expect} from "@playwright/test";

test.describe('Testcases revolving around creating new per owners',  () => {
    test('happy path to create a new Owner', async ({addOwnersPage}) => {
        const newOwner = getTestData('owners.json')["Julian"];
        await addOwnersPage.addNewOwner(newOwner)
        await addOwnersPage.isOwnerCreatedSuccessfully();
    })

    test('Testing entries with empty fields or wrong data', async ({addOwnersPage}) => {
        const newOwner = getTestData('owners.json')["Julian"];
        await addOwnersPage.validateInconsistentDataInput(newOwner)
    })

    //Since the telephone number is an edgecase I designed two additional testcases
    test('telephone field validates blank and format independently', async ({addOwnersPage}) => {
        await test.step('empty telephone shows must not be blank', async () => {
            // I was unsure if this behaviour is a bug or 'intended' to check the catch so I added this case
            await addOwnersPage.submitForm();
            const telephoneErrors = await addOwnersPage.getTelephoneErrors();
            expect(telephoneErrors).toEqual(expect.arrayContaining([
                'must not be blank',
                'Telephone must be a 10-digit number'
            ]));
        });
    })

    test('Add an already existing owner', async ({addOwnersPage}) => {
        // In this testszenario it passes but in a real life example I would strongly advise to prohibit to add existing users
        const newOwner = getTestData('owners.json')["Harold"]
        await addOwnersPage.addNewOwner(newOwner)
        await addOwnersPage.isOwnerCreatedSuccessfully();
    })
})
