import {test as base} from '@playwright/test';
import {OwnersPage} from "./pageObjects/pages/ownerPages/ownersPage.page";
import {WelcomePage} from "./pageObjects/pages/welcomePage.page";
import {AddNewOwnerPage} from "./pageObjects/pages/ownerPages/createNewOwnerPage.page";


type pageFixtures = {
    ownersPage: OwnersPage;
    welcomePage: WelcomePage;
    addOwnersPage: AddNewOwnerPage;
};

export const test = base.extend<pageFixtures>({
    welcomePage: async ({page}, use) => {
        const welcomePage = new WelcomePage(page);
        await page.goto('/');
        await welcomePage.isExpectedPage();
        await welcomePage.validateStructure();
        await use(welcomePage);
    },

    ownersPage: async ({page, welcomePage}, use) => {
        // WelcomePage fixture runs first (declared as dependency)
        await welcomePage.navBar.isComponentAvailable();
        await welcomePage.navBar.navigateToOwnerPage();

        const ownersPage = new OwnersPage(page)

        await ownersPage.isExpectedPage();
        await ownersPage.validateStructure();
        await use(ownersPage);
    },

    addOwnersPage: async ({page, ownersPage}, use) => {
        // OwnersPage fixture runs first (declared as dependency)
        await ownersPage.openAddNewOwnerPage();

        const createNewOwnersPage = new AddNewOwnerPage(page)

        await createNewOwnersPage.isExpectedPage();
        await createNewOwnersPage.validateStructure();
        await use(createNewOwnersPage);
    }
});

export {expect} from '@playwright/test';
