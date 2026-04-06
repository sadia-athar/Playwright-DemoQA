import { expect } from '@playwright/test';
import data from '../Test-data/data.json';

export class AddDetailsPage {
    constructor(page) {
        this.page = page;
        this.firstName = '#firstName';
        this.lastName = '#lastName';
        this.email = '#userEmail';
        this.age = '#age';
        this.salary = '#salary';
        this.department = '#department';
        this.submit = '#submit';
        this.result = 'tbody tr:nth-child(4) td:nth-child(1)';
    }

    async Filldetails() {
        await this.page.locator(this.firstName).fill(data.Details.FirstName);
        await this.page.locator(this.lastName).fill(data.Details.LastName);
        await this.page.locator(this.email).fill(data.Details.Email);
        await this.page.locator(this.age).fill(data.Details.Age);
        await this.page.locator(this.salary).fill(data.Details.Salary);
        await this.page.locator(this.department).fill(data.Details.Department);
    }

    async Submit() {
        await this.page.locator(this.submit).click();
        await expect(this.page.locator(this.result)).toBeVisible();
    }
}