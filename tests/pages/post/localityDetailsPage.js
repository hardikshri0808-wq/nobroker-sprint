const { expect } = require('@playwright/test');

class LocalityDetailsPage {

    constructor(page) {

        this.page = page;

        this.localitySelector = page.getByPlaceholder(
            "Enter location / society name"
        );

        this.locationSuggestion = page.locator(
            `//div[@role='option']`
        );

        this.landmarkSelector = page.getByPlaceholder(
            "e.g. Evergreen street"
        );

        this.saveAndContinueBtn = page.locator(
            '#saveAndContinue'
        );
    }

    async waitForOverlayGone(timeout = 30000) {

        const overlay = this.page.locator('.busy-holder');

        if (await overlay.count() > 0) {

            await overlay.last().waitFor({
                state: 'hidden',
                timeout
            }).catch(() => {});
        }
    }

    async verifyLocalityPageLoaded() {

        await this.localitySelector.waitFor({
            state: 'visible',
            timeout: 40000
        });

        await expect(this.localitySelector).toBeVisible();
    }

    async selectLocality(locality) {

        await this.waitForOverlayGone();

        await this.localitySelector.waitFor({
            state: 'visible',
            timeout: 40000
        });

        await this.localitySelector.scrollIntoViewIfNeeded();

        await this.localitySelector.click();

        // CLEAR EXISTING VALUE IF ANY
        await this.localitySelector.fill('');

        // TYPE SLOWLY FOR AUTOCOMPLETE STABILITY
        await this.localitySelector.pressSequentially(locality, {
            delay: 100
        });

        // WAIT FOR SUGGESTIONS
        const firstSuggestion = this.locationSuggestion.first();

        await firstSuggestion.waitFor({
            state: 'visible',
            timeout: 30000
        });

        await firstSuggestion.scrollIntoViewIfNeeded();

        await firstSuggestion.click();

        // WAIT FOR MAP + BACKEND UPDATE
        await this.page.waitForTimeout(2500);

        await this.waitForOverlayGone();

        // VERIFY VALUE SELECTED
        await expect(this.localitySelector)
            .not.toHaveValue('', {
                timeout: 15000
            });
    }

    async fillLandmark(landmark) {

        await this.landmarkSelector.waitFor({
            state: 'visible',
            timeout: 20000
        });

        await this.landmarkSelector.scrollIntoViewIfNeeded();

        await this.landmarkSelector.click();

        await this.landmarkSelector.fill('');

        await this.landmarkSelector.fill(landmark);

        await expect(this.landmarkSelector)
            .toHaveValue(landmark);
    }

    async clickSaveAndContinue() {

        await this.waitForOverlayGone();

        // EXTRA STABILIZATION FOR GOOGLE MAPS
        await this.page.waitForTimeout(2000);

        // CLOSE CHAT POPUP IF PRESENT
        const chatPopupClose = this.page.locator(
            'svg[width="20"]'
        );

        if (await chatPopupClose.isVisible().catch(() => false)) {

            await chatPopupClose.click().catch(() => {});
        }

        await this.saveAndContinueBtn.waitFor({
            state: 'visible',
            timeout: 20000
        });

        await expect(this.saveAndContinueBtn).toBeEnabled();

        await this.saveAndContinueBtn.scrollIntoViewIfNeeded();

        await this.saveAndContinueBtn.click();

        // WAIT FOR PAGE TRANSITION
        await this.page.waitForTimeout(3000);

        await this.waitForOverlayGone();

        // VERIFY RESALE PAGE LOADED
        await this.page.getByPlaceholder(
            'Enter Amount'
        ).waitFor({
            state: 'visible',
            timeout: 40000
        });
    }
}

module.exports = LocalityDetailsPage;