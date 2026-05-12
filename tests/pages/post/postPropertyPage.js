class PostPropertyPage {

    constructor(page) {
        this.page = page;
        this.postNowBtn = page.locator('#postNow');
        this.cityDropdown = page.getByText('Select City');
        this.whatsAppToggle = page.locator(`//div[@class="nb-switch-toggle xs"]`);
        this.resaleBtn = page.getByText('Resale', { exact: true });
        this.startPostingBtn = page.getByRole('button', { name: 'Start Posting Your Ad For FREE' });
    }

    /** Wait for the busy-holder/loading overlay to disappear */
    async waitForOverlayGone(timeout = 20000) {
        await this.page.locator('.busy-holder').waitFor({ state: 'hidden', timeout }).catch(() => {});
        await this.page.locator('.busy-holder.backdrop').waitFor({ state: 'hidden', timeout }).catch(() => {});
    }

    async handleIntroPage() {
        // Wait for page to settle after navigation to post-property form
        await this.page.waitForLoadState('domcontentloaded');
        await this.waitForOverlayGone();
        // If returning user, "Post Now" might be visible
        const postNowCount = await this.postNowBtn.count();
        if (postNowCount > 0) {
            const visible = await this.postNowBtn.first().isVisible();
            if (visible) {
                await this.postNowBtn.first().click();
                await this.waitForOverlayGone();
            }
        }
    }

    async selectCity(city) {
        // Wait for any loading overlay to vanish before clicking the dropdown
        await this.waitForOverlayGone();
        await this.page.waitForLoadState('domcontentloaded');
        await this.cityDropdown.waitFor({ state: 'visible', timeout: 15000 });
        await this.cityDropdown.click();
        await this.page
            .locator(`//div[contains(@class,"nb-select__option") and text()="${city}"]`)
            .waitFor({ state: 'visible', timeout: 10000 });
        await this.page
            .locator(`//div[contains(@class,"nb-select__option") and text()="${city}"]`)
            .click();
    }

    async toggleWhatsApp() {
        await this.waitForOverlayGone();
        await this.whatsAppToggle.click();
    }

    async selectAdType() {
        await this.waitForOverlayGone();
        await this.resaleBtn.click();
    }

    async startPosting() {
        await this.waitForOverlayGone();
        await this.startPostingBtn.waitFor({ state: 'visible', timeout: 10000 });
        await this.startPostingBtn.click();
        await this.waitForOverlayGone();
    }
}

module.exports = PostPropertyPage;