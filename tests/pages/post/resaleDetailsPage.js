const { expect } = require('@playwright/test');
class ResaleDetailsPage {
    constructor(page) {
        this.page = page;
        this.expectedPrice = page.locator('#rent');
        this.availableFrom = page.getByPlaceholder('dd/mm/yyyy');
        this.furnishingType = page.locator('#furnishing');
        this.parkingType = page.locator('#parkingType');
        this.description = page.getByPlaceholder('Write a few lines about your property something which is special and makes your property stand out. Please do not mention your contact details in any format.');
        this.saveAndContinueBtn = page.locator('#saveAndContinue');
    }

    async waitForOverlayGone(timeout = 20000) {
        await this.page.locator('.busy-holder').waitFor({ state: 'hidden', timeout }).catch(() => {});
    }

    async verifyResalePageLoaded() {
        await this.expectedPrice.waitFor({
            state: 'visible',
            timeout: 30000
        });
    }

    async fillExpectedPrice(price) {
        await this.expectedPrice.waitFor({ state: 'visible', timeout: 20000 });
        await this.expectedPrice.fill(price);
    }

    async fillAvailableFromDate() {
        await this.availableFrom.waitFor({ state: 'visible', timeout: 10000 });
        await this.availableFrom.click();   //fill Available From date
        await this.page.locator(`.react-datepicker__day--today`).click();
    }

    async selectFurnishingType(furnishingType) {
        await this.furnishingType.click();
        const option = this.page.locator(`//div[text()='${furnishingType}']`);
        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });
        
        await option.last().click();
        
        await expect(this.furnishingType).toContainText(furnishingType);
        //Fully furnished or Semi-furnished or Unfurnished
    }

    async selectParkingType(parkingType) {
        await this.parkingType.waitFor({ state: 'visible', timeout: 10000 });
        await this.parkingType.click();
        const option = this.page.locator(`//div[text()='${parkingType}']`);
        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });
        await option.last().click();
        await expect(this.parkingType).toContainText(parkingType);
        //Bike or Car or Both or None
    }

    async writeDescription(description) {
        await this.description.waitFor({ state: 'visible', timeout: 10000 });
        await this.description.fill(description);
    }

    async clickSaveAndContinue() {
        await this.waitForOverlayGone();
        await this.saveAndContinueBtn.click();
        await this.waitForOverlayGone();
    }
}

module.exports = ResaleDetailsPage;