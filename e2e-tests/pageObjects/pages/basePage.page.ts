import {Page} from "@playwright/test";
import {MenuBarComponent} from "../components/menuBar.components";

/*
    An abstract basePage was created to ensure that every new pageObject implements at least the folliwng two methods:
    isExpectedPage: Ensure we are navigating on the Page we intend to
    validateStructure: Ensure that every component and view is shown and the page was loaded properly
 */

export abstract class BasePage {
    protected readonly page: Page;
    public readonly navBar: MenuBarComponent;

    protected constructor(page: Page) {
        this.page = page;
        this.navBar = new MenuBarComponent(page);
    }

    abstract isExpectedPage(): void;

    abstract validateStructure(): void;
}
