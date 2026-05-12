const { expect } = require('@playwright/test');

class SearchResultPage {

    constructor(page) {

        this.page = page;

        this.sortDropdown = page.locator('#sortingSection');

        // this.minPriceSlider = page.locator("(//div[@role='slider'])[1]");

        // this.maxPriceSlider = page.locator("(//div[@role='slider'])[2]");

        this.propertyCards = page.locator(`//article[@aria-label="article"]`).first();  // Update with actual selector
        this.errorMessageText = page.locator('.messageText').first();  // Update with actual selector for error message
    }

    
    async verifyResultsLoaded() {

        // Verify at least one card visible
        await expect(this.propertyCards).toBeVisible();
    }

    async applySort(sortOption) {

        // Open dropdown
        await this.sortDropdown.click();

        // Select low to high
        await this.page.getByText(sortOption).click();  // NoBroker Rank or Posted On (Newest First) or Posted On (Oldest First) or Price(Low to High) or Price(High to Low) or Available From (Earliest First) or Available From (Oldest First)

        // Optional wait
        // await this.page.waitForTimeout(3000);
    }

    async furnishFilter(option) {

        // Click filter section
        await this.page.getByLabel(option).click();   //Full or Semi or None
    }
    async parkingFilter(option) {

        // Click filter section
        await this.page.getByLabel(option).click();    // 2 Wheeler or 4 Wheeler
    }
    async openArticle(sequence) {

        // Wait for new tab opening
        const [newPage] = await Promise.all([

            this.page.context().waitForEvent('page'),

            this.page.locator(`#article_${sequence - 1}`).click()
        ]);

        // Wait for page load
        await newPage.waitForLoadState();

        // Return new tab page object
        return newPage;
    }



    async verifyErrorMessage() {

        await expect(this.errorMessageText).toBeVisible();
        await expect(this.errorMessageText).toContainText('PLEASE SELECT A LOCALITY');
    }
}
module.exports = SearchResultPage;