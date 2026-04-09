import { page } from '@playwright/test';
export class BrokenImage {
    constructor(page) {
        this.page = page;
        this.brokenImageButton = 'body > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > ul:nth-child(1) > li:nth-child(7)';
        this.brokenImage = 'img[src="/images/Toolsqa_1.jpg"]';
    }
    async brokenImageMethod()
    {
        await this.page.locator(this.brokenImageButton).click();
        await this.page.locator(this.brokenImage).click();

        
    }
    
}