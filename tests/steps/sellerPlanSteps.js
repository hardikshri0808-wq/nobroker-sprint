const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const SellerPlansPage = require('../pages/sellerPlanPage');

setDefaultTimeout(60 * 1000);

Given('seller plan user opens NoBroker website', { timeout: 60000 }, async function () {
    this.sellerPlansPage = new SellerPlansPage(this.page);
    await this.sellerPlansPage.openWebsite('https://www.nobroker.in/');
    await expect(this.page).toHaveURL(/nobroker\.in/);
});


When('seller plan user clicks on the menu', async function () {
    await this.sellerPlansPage.clickMenu();
});

When('user clicks on seller plans', async function () {
    await this.sellerPlansPage.clickSellerPlans();
    await expect(this.sellerPlansPage.subscribeButton).toBeVisible();
});

When('user clicks on subscribe', async function () {
    await this.sellerPlansPage.clickSubscribe();
});

When('user clicks on view qr', async function () {
    await this.sellerPlansPage.clickViewQR();
    await expect(this.sellerPlansPage.showQRButton).toBeVisible();
});

When('user clicks on show qr', async function () {
    await this.sellerPlansPage.clickShowQR();
    await expect(this.sellerPlansPage.backButton).toBeVisible();
});

When('user navigates back', async function () {
    await this.sellerPlansPage.clickBackButton();
    await expect(this.sellerPlansPage.yesButton).toBeVisible();
});

When('user clicks yes on confirmation popup', async function () {
    await this.sellerPlansPage.clickYesButton();
    await expect(this.sellerPlansPage.profileSection).toBeVisible();
});

When('user opens profile section', async function () {
    await this.page.locator('//span[@class="whitespace-nowrap truncate overflow-hidden max-w-10p text-header-text-color"]').hover();
    await expect(this.sellerPlansPage.dashboardOption).toBeVisible();
});

When('user clicks on dashboard', async function () {
    await this.sellerPlansPage.clickDashboard();
    await expect(this.sellerPlansPage.timelineOption).toBeVisible();
});

When('user clicks on timeline', async function () {
    await this.sellerPlansPage.clickTimeline();
    await expect(this.sellerPlansPage.yourPaymentsOption).toBeVisible();
});

Then('user clicks on your payments', async function () {
    await this.sellerPlansPage.clickYourPayments();

    await this.sellerPlansPage.page.screenshot({
        path: 'screenshots/sellerPlan_Success.png',
        fullPage: false
    });
});