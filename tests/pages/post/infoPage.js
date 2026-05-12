const { expect } = require('@playwright/test');
const path = require('path');

class InfoPage {
    constructor(page) {
        this.page = page;
        this.uploadPhotoBtn = page.locator('#uploadImage');
        this.saveAndContinueBtn = page.getByRole('button', { name: 'Save & Continue' });
        // this.khataSelector = page.locator('#additionalInfoPypForm-aea__KHATA_CERTIFICATE-nbInput');
        this.saleDeedSelector = page.locator('#additionalInfoPypForm-aea__SALE_DEED-nbInput');
        this.propertyTaxPaidSelector = page.locator('#aea__PROPERTY_TAX-aea__PROPERTY_TAX-nbInput');
        this.occupancyCertificateSelector = page.locator('#aea__OCCUPATION_CERTIFICATE-aea__OCCUPATION_CERTIFICATE-nbInput');
        // this.completionCertificateSelector = page.locator('#additionalInfoPypForm-aea__COMPLETION_CERTIFICATE-nbInput');
        this.everydayAvailabilitySelector = page.locator('//div[@value="EVERYDAY"]');
        this.weekdayAvailabilitySelector = page.locator('//div[@value="WEEKDAY"]');
        this.weekendAvailabilitySelector = page.locator('//div[@value="WEEKEND"]');
        this.startTimeSelector = page.getByPlaceholder('Start time');
        this.endTimeSelector = page.getByPlaceholder('End time');
        this.finishPostingBtn = page.getByRole('button', { name: 'Finish Posting' });
        this.congratsMessage = page.getByText('Congratulations!');
    }

    async waitForOverlayGone(timeout = 20000) {
        await this.page.locator('.busy-holder').waitFor({ state: 'hidden', timeout }).catch(() => {});
    }

    async verifyInfoPageLoaded() {
        await this.page.locator('#uploadImage').waitFor({
            state: 'attached',
            timeout: 30000
        });
    }

    async uploadPhotos() {

        const photoPath = path.join(
            __dirname,
            '../../data/flat2.jpg'
        );

        await this.page.locator('#uploadImage')
            .setInputFiles(photoPath);

        // WAIT FOR IMAGE TO UPLOAD
        await this.page.waitForTimeout(5000);
    }

    async clickGallerySaveAndContinue() {

        await this.saveAndContinueBtn.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.saveAndContinueBtn.scrollIntoViewIfNeeded();

        await this.saveAndContinueBtn.click();

        // WAIT FOR ADDITIONAL INFO MODULE
        await this.saleDeedSelector.waitFor({
            state: 'visible',
            timeout: 40000
        });
    }

    async selectSaleDeed(choice) {
        await this.saleDeedSelector.waitFor({ state: 'visible', timeout: 20000 });
        await this.saleDeedSelector.click();
        const option = this.page.locator(`//div[text()='${choice}']`);
        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });
        await option.last().click();
        await expect(this.saleDeedSelector).toContainText(choice);
        //Yes or No or Don't Know
    }
    // async selectKhata(choice) {
    //     await this.khataSelector.waitFor({ state: 'visible', timeout: 20000 });
    //     await this.khataSelector.click();
    //     const option = this.page.locator(`//div[text()='${choice}']`);
    //     await option.last().waitFor({
    //         state: 'visible',
    //         timeout: 30000
    //     });
    //     await option.last().click();
    //     await expect(this.khataSelector).toContainText(choice);
    //     //Yes, A-Khata or Yes, B-Khata or No or Don't Know
    // }
    // async selectCompletionCertificate(choice) {
    //     await this.completionCertificateSelector.waitFor({ state: 'visible', timeout: 20000 });
    //     await this.completionCertificateSelector.click();
    //     const option = this.page.locator(`//div[text()='${choice}']`);
    //     await option.last().waitFor({
    //         state: 'visible',
    //         timeout: 30000
    //     });
    //     await option.last().click();
    //     await expect(this.completionCertificateSelector).toContainText(choice);
    //     //Yes or No or Don't Know
    // }

    async selectPropertyTaxPaid(choice) {
        await this.propertyTaxPaidSelector.waitFor({ state: 'visible', timeout: 10000 });
        await this.propertyTaxPaidSelector.click();
        const option = this.page.locator(`//div[text()='${choice}']`);
        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });
        await option.last().click();
        await expect(this.propertyTaxPaidSelector).toContainText(choice);
        //Yes or No or Don't Know
    }

    async selectOccupancyCertificate(choice) {
        await this.occupancyCertificateSelector.waitFor({ state: 'visible', timeout: 10000 });
        await this.occupancyCertificateSelector.click();
        const option = this.page.locator(`//div[text()='${choice}']`);
        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });
        await option.last().click();
        await expect(this.occupancyCertificateSelector).toContainText(choice);
        //Yes or No or Don't Know
    }
    async clickSaveAndContinue() {

        await this.waitForOverlayGone();

        await this.saveAndContinueBtn.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.saveAndContinueBtn.scrollIntoViewIfNeeded();

        await this.saveAndContinueBtn.click();

        // WAIT FOR SCHEDULE MODULE
        await this.startTimeSelector.waitFor({
            state: 'visible',
            timeout: 40000
        });
    }
    async verifyAvailabilitySelector() {
        await this.everydayAvailabilitySelector.waitFor({
            state: 'visible',
            timeout: 30000
        });
    }

    async selectAvailability(type) {
        if (type === 'Everyday') await this.everydayAvailabilitySelector.click();
        else if (type === 'Weekday') await this.weekdayAvailabilitySelector.click();
        else await this.weekendAvailabilitySelector.click();
    }

    async selectStartTime(time) {
        await this.startTimeSelector.waitFor({ state: 'visible', timeout: 10000 });
        await this.startTimeSelector.click();
        const option = this.page.locator(`//li[text()='${time}']`);
        await option.waitFor({
            state: 'visible',
            timeout: 30000
        });
        await option.last().click();
        const startTimeValue = await this.startTimeSelector.inputValue();

        expect(time.toLowerCase())
            .toContain(startTimeValue.toLowerCase());
    }

    async selectEndTime(time) {
        await this.endTimeSelector.waitFor({ state: 'visible', timeout: 10000 });
        await this.endTimeSelector.click();
        const option = this.page.locator(`//li[text()='${time}']`);
        await option.waitFor({
            state: 'visible',
            timeout: 30000
        });
        await option.last().click();
        const endTimeValue = await this.endTimeSelector.inputValue();

        expect(time.toLowerCase())
            .toContain(endTimeValue.toLowerCase());
    }

    

    async clickFinishPosting() {
        await this.waitForOverlayGone();
        await this.finishPostingBtn.waitFor({ state: 'visible', timeout: 10000 });
        await this.finishPostingBtn.click();
    }

    async verifyPosting() {
        await expect(this.congratsMessage).toBeVisible({ timeout: 30000 });
    }
}

module.exports = InfoPage;