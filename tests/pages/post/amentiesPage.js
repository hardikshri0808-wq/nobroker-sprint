const { expect } = require('@playwright/test');
class AmentiesPage {
    constructor(page) {
        this.page = page;
        this.bathroomIncrease = page.locator('#inc-btn-bathroom-counter-input-filed');
        this.balconyIncrease = page.locator('#inc-btn-balconie-counter-input-field');
        this.waterSupplySelector = page.locator('#amenitiesPypForm-waterSupply-nbInput');
        this.gym = page.locator(`//input[@id="positive-btn"][@name='Gym']`);
        this.noGym = page.locator(`//input[@id="negative-btn"][@name='Gym']`);
        this.powerBackupSelector = page.locator('#amenitiesPypForm-powerBackup-nbInput');
        this.noGatedSecurity = page.locator(`//input[@id="negative-btn"][@name='Gated Security']`);
        this.gatedSecurity = page.locator(`//input[@id="positive-btn"][@name='Gated Security']`);
        this.propertyShower = page.locator('#aea__HOUSE_KEY_WITH-aea__HOUSE_KEY_WITH-nbInput');
        this.saveAndContinueBtn = page.locator('#saveAndContinue');
    }

    async waitForOverlayGone(timeout = 20000) {
        await this.page.locator('.busy-holder').waitFor({ state: 'hidden', timeout }).catch(() => {});
    }

    async verifyAmentiesPageLoaded() {
        await this.bathroomIncrease.waitFor({
            state: 'visible',
            timeout: 30000
        });
    }

    async bathRoomSelect(bathrooms) {
        await this.bathroomIncrease.waitFor({ state: 'visible', timeout: 20000 });
        for (let i = 0; i < bathrooms; i++) {
            await this.bathroomIncrease.click();
        }
    }

    async balconySelect(balconies) {
        await this.balconyIncrease.waitFor({ state: 'visible', timeout: 10000 });
        for (let i = 0; i < balconies; i++) {
            await this.balconyIncrease.click();
        }
    }

    async selectWaterSupply(supply) {
        await this.waterSupplySelector.waitFor({ state: 'visible', timeout: 10000 });
        await this.waterSupplySelector.click();
        const option = this.page.locator(`//div[text()='${supply}']`);
        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });     
        
        await option.last().click();
        
                // VERIFY
        await expect(this.waterSupplySelector).toContainText(supply);
        //Corporation or Borewell or Both
    }

    async selectPowerBackup(backup) {
        await this.powerBackupSelector.waitFor({ state: 'visible', timeout: 10000 });
        await this.powerBackupSelector.click();
        const option = this.page.locator(`//div[text()='${backup}']`);
        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });
        await option.last().click();
        await expect(this.powerBackupSelector).toContainText(backup);
        //Full or Partial or None
    }

    async selectGym(available) {
        if (available) await this.gym.click();
        else await this.noGym.click();
    }

    async selectGatedSecurity(available) {
        if (available) await this.gatedSecurity.click();
        else await this.noGatedSecurity.click();
    }

    async selectPropertyShower(shower) {
        await this.propertyShower.waitFor({ state: 'visible', timeout: 10000 });
        await this.propertyShower.click();
        const option = this.page.locator(`//div[text()='${shower}']`);
        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });
        await option.last().click();
        await expect(this.propertyShower).toContainText(shower);
        //Need help or I will show or Neighbours or Friends/Relatives or Security or Tenants or Others
    }

    async clickSaveAndContinue() {
        await this.waitForOverlayGone();
        await this.saveAndContinueBtn.click();
        await this.waitForOverlayGone();
    }
}

module.exports = AmentiesPage;