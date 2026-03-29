import {expect, test} from "@playwright/test";
import {WelcomePage} from "../pageObjects/pages/welcomePage.page";

// This spec file is not part fof the actual functionality testing buzt was used during development to ensure newly built page objects and components work as intended

test.describe('dev tests for page object and component testing', () => {
    test('testing that the base Url is set correctly', async ({page}) => {
        await page.goto('/');
        await expect(page).toHaveURL('/');
    })

    test('testing welcomepage and navbarComponent', async ({page}) => {
        await page.goto('/');
        const welcomePage = new WelcomePage(page);

        await welcomePage.isExpectedPage();
        await welcomePage.validateStructure();

        await welcomePage.navBar.isComponentAvailable();
    })
})


