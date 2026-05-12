const { expect } = require('@playwright/test');

class PropertyDetailsPage {
    constructor(page) {
        this.page = page;
        this.propertyTypeSelector = page.locator('#apartmentType');
        this.bhkTypeSelector = page.locator('#bhkType');
        this.ownershipTypeSelector = page.locator('#ownershipType');
        this.builtUpAreaSelector = page.getByPlaceholder("Built Up Area");
        this.propertyAgeSelector = page.locator('#propertyAge');
        this.facingSelector = page.locator('#propertyFacing');
        this.noOfFloorSelector = page.locator('#commercialTotalSearch');
        this.saveAndContinueBtn = page.locator('#saveAndContinue');
    }

    async waitForOverlayGone(timeout = 20000) {
        await this.page.locator('.busy-holder').waitFor({ state: 'hidden', timeout }).catch(() => {});
    }

    async verifyPropertyDetailsPage() {
        await this.page.waitForLoadState();
        await expect(this.page).toHaveURL(/property\/manage/);
    }

    async selectPropertyType(type) {
        await this.propertyTypeSelector.waitFor({
            state: 'visible',
            timeout: 30000
        });

        await this.propertyTypeSelector.click();

        const option = this.page.locator(
            `.nb-select__option:has-text("${type}")`
        ).last();

        await option.waitFor({
            state: 'visible',
            timeout: 30000
        });

        await option.scrollIntoViewIfNeeded();

        await option.click();

        // WAIT FOR DROPDOWN TO CLOSE
        await this.page.waitForTimeout(1000);

        // RETRY ASSERTION STABILITY
        await expect(this.propertyTypeSelector)
            .toContainText(type, {
                timeout: 15000
            });
    }

    async selectBHKType(type) {
        await this.bhkTypeSelector.waitFor({ state: 'visible', timeout: 10000 });
        await this.bhkTypeSelector.click();
        //1 RK or 1 BHK or 2 BHK or 3 BHK or 4 BHK or 4+ BHK
        const option = this.page.locator(
            `//div[text()='${type}']`
        );

        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });

        await option.last().click();

        // VERIFY
        await expect(this.bhkTypeSelector).toContainText(type);
    }

    async selectOwnershipType(type) {
        await this.ownershipTypeSelector.click();
        //On Lease or Self Owned
        const option = this.page.locator(
            `//div[text()='${type}']`
        );

        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });

        await option.last().click();

        // VERIFY
        await expect(this.ownershipTypeSelector).toContainText(type);
    }

    async enterBuiltUpArea(area) {
        await this.builtUpAreaSelector.waitFor({ state: 'visible', timeout: 10000 });
        await this.builtUpAreaSelector.fill(area);  // 1000 for 2bhk
    }

    async selectPropertyAge(propertyAge) {
        await this.propertyAgeSelector.click();
        //Under Construction or Less than a Year or 1 to 3 year or 3 to 5 year or 5 to 10 year or More than 10 year
        const option = this.page.locator(
            `//div[text()='${propertyAge}']`
        );

        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });

        await option.last().click();

        // VERIFY
        await expect(this.propertyAgeSelector).toContainText(propertyAge);
    }

    async selectFacing(facing) {
        await this.facingSelector.click();
        //North or South or East or West or North-East or South-East or North-West or South-West or Don't Know
        const option = this.page.locator(
            `//div[text()='${facing}']`
        );

        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });

        await option.last().click();

        // VERIFY
        await expect(this.facingSelector).toContainText(facing);
    }

    async selectNoOfFloor(noOfFloor) {
        await this.noOfFloorSelector.click();

        const option = this.page.locator(
            `//div[contains(@class,"nb-select__option") and text()='${noOfFloor}']`
        );

        await option.last().waitFor({
            state: 'visible',
            timeout: 30000
        });

        await option.last().click();

        // VERIFY
        await expect(this.noOfFloorSelector).toContainText(noOfFloor);
    }

    async clickSaveAndContinue() {
        await this.waitForOverlayGone();

        await this.saveAndContinueBtn.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await expect(this.saveAndContinueBtn).toBeEnabled();

        await this.saveAndContinueBtn.scrollIntoViewIfNeeded();

        await this.saveAndContinueBtn.click();

        // WAIT FOR NEXT PAGE TO STABILIZE
        await this.page.waitForTimeout(2000);

        await this.waitForOverlayGone();

        // VERIFY LOCALITY PAGE OPENED
        await this.page.getByPlaceholder(
            "Enter location / society name"
        ).waitFor({
            state: 'visible',
            timeout: 40000
        });

    }
    
}

module.exports = PropertyDetailsPage;