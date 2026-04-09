import { expect } from '@playwright/test';
import data from '../Test-data/data.json';

export class EditRow {
    constructor(page) {
        this.page = page;
        this.EfirstName = '#firstName';
        this.ElastName = '#lastName';
        this.submit = '#submit';
        this.edit = "span[id='edit-record-2'] svg";
        //this.inputfieldFirstN = this.page.locator("tbody tr:nth-child(2) td:nth-child(2)");
        this.inputfieldLastN = this.page.locator("tbody tr:nth-child(2) td:nth-child(2)");
        this.inputField1 = this.page.locator(this.EfirstName);
        this.inputField2 = this.page.locator(this.ElastName);
    }
    async editUser()
    {
        await this.page.locator(this.edit).click();
        await this.inputField1.clear(); 
        await this.inputField1.fill(data.Details.EditfirstName);
        await this.inputField2.clear(); 
        await this.inputField2.fill(data.Details.EditlastName);

        await this.page.locator(this.submit).click();
        //await expect(this.inputfieldFirstN).toHaveText(data.Details.EditfirstName);
        await expect(this.inputfieldLastN).toHaveText(data.Details.EditlastName);
    }
    /*async EditButton() {
        await this.page.locator(this.edit).click();
    }

    async EditfirstName() {
        
        await this.inputField1.clear(); 
        await this.inputField1.fill(data.Details.EditfirstName);
    }

    async EditlastName() {
        
        await this.inputField2.clear(); 
        await this.inputField2.fill(data.Details.EditlastName);
    }

    async SubmitButton() {
        await this.page.locator(this.submit).click();

        await expect(this.inputField1).toHaveValue(data.Details.EditfirstName);
        await expect(this.inputField2).toHaveValue(data.Details.EditlastName);
    }*/
}