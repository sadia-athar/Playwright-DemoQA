import { expect } from '@playwright/test';

export class NavigatetodetailsPage {
    constructor(page) {
        this.page = page;
        this.Element = 'https://demoqa.com/elements';
        this.WebTables = 'https://demoqa.com/webtables';
        this.AddButton = '#addNewRecordButton';
        this.RegisterText = '#registration-form-modal';
    }

    async visitWebsite() {
        await this.page.goto('/');
        await expect(this.page).toHaveURL('/');
    }

    async GotoElement() {
        await this.page.getByText('Elements').click();
        await expect(this.page).toHaveURL(this.Element);
    }

    async GotoWebTables() {
        await this.page.getByText('Web Tables').click();
        await expect(this.page).toHaveURL(this.WebTables);
    }

    async AddDetails() {
        await this.page.locator(this.AddButton).click();
        await expect(this.page.locator(this.RegisterText)).toBeVisible();
    }
}