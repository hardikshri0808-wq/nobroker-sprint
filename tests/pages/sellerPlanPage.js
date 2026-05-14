

class SellerPlansPage {

    constructor(page) {

        this.page = page;

        this.menuButton = page.getByAltText('hamburger');

        this.sellerPlansOption = page.locator('//a[text()="Seller Plans"]');
        
        this.subscribeButton = page.locator('//span[text()="Subscribe"]').first();


        this.viewQRButton = page.getByRole('button', { name: 'View' });

        this.showQRButton = page.locator('//button[text()="Show QR Code"]');

        this.backButton = page.locator('//div[@class="icon-back-arrow pointer qr-arrow"]');

        this.yesButton = page.getByRole('button', { name: 'Yes' });

        this.profileSection = page.locator('//span[@class="whitespace-nowrap truncate overflow-hidden max-w-10p text-header-text-color"]');

        this.dashboardOption = page.locator('//span[text()="My Dashboard"]');

        this.timelineOption = page.locator('//a[text()="Timeline"]');

        this.yourPaymentsOption = page.locator('//a[text()="Your Payments"]');

    }

    async openWebsite(url) {

        await this.page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await this.menuButton.waitFor({
            state: 'visible',
            timeout: 15000
        });
    }

    async clickMenu() {
        await this.menuButton.click();
    }

    async clickSellerPlans() {
        await this.sellerPlansOption.click();
    }

    async clickSubscribe() {
        await this.subscribeButton.click();
    }

    async clickViewQR() {

    const viewButton = this.page
            .getByRole('button', { name: 'View' })
            .first();

        await viewButton.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await viewButton.scrollIntoViewIfNeeded();

        await viewButton.click();
    }

    async clickShowQR() {

    await this.showQRButton.waitFor({state: 'visible',timeout: 10000});

    await this.showQRButton.scrollIntoViewIfNeeded();

    await this.showQRButton.click({ force: true });
}

    async clickBackButton() {
        await this.backButton.click();
    }

    async clickYesButton() {
        await this.yesButton.click();
    }

    async openProfileSection() {
        await this.profileSection.hover();
    }

    async clickDashboard() {
        await this.dashboardOption.click();
    }

    async clickTimeline() {
        await this.timelineOption.click();
    }

    async clickYourPayments() {
        await this.yourPaymentsOption.click();
    }



}

module.exports = SellerPlansPage;