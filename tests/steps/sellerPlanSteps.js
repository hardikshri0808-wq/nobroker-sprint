const { Given, When, Then, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

const SellerPlansPage = require('../pages/sellerPlanPage');

setDefaultTimeout(60 * 1000);

let browser;
let context;
let page;
let sellerPlansPage;

Given('seller plan user opens NoBroker website', { timeout: 60000 }, async function () {

    browser = await chromium.launch({
        headless: false,
        slowMo: 500
    });

    context = await browser.newContext(
        { storageState: 'tests/auth/authData.json' }
    );

    page = await context.newPage();

    sellerPlansPage = new SellerPlansPage(page);

    await sellerPlansPage.openWebsite('https://www.nobroker.in/');
    await expect(page).toHaveURL(/nobroker\.in/);
});


When('seller plan user clicks on the menu', async function () {
    await sellerPlansPage.clickMenu();

});

When('user clicks on seller plans', async function () {
    await sellerPlansPage.clickSellerPlans();
    await expect(sellerPlansPage.subscribeButton).toBeVisible();
});

When('user clicks on subscribe', async function () {
    await sellerPlansPage.clickSubscribe();
    //await expect(sellerPlansPage.viewQRButton.first()).toBeVisible();
});

When('user clicks on view qr', async function () {
    await sellerPlansPage.clickViewQR();
    await expect(sellerPlansPage.showQRButton).toBeVisible();
});

When('user clicks on show qr', async function () {
    await sellerPlansPage.clickShowQR();
    await expect(sellerPlansPage.backButton).toBeVisible();
});

When('user navigates back', async function () {
    await sellerPlansPage.clickBackButton();
    await expect(sellerPlansPage.yesButton).toBeVisible();
});

When('user clicks yes on confirmation popup', async function () {
    await sellerPlansPage.clickYesButton();
    await expect(sellerPlansPage.profileSection).toBeVisible();
});

When('user opens profile section', async function () {

    await page.locator('//span[@class="whitespace-nowrap truncate overflow-hidden max-w-10p text-header-text-color"]').hover();
    await expect(sellerPlansPage.dashboardOption).toBeVisible();
});

When('user clicks on dashboard', async function () {
    await sellerPlansPage.clickDashboard();
    await expect(sellerPlansPage.timelineOption).toBeVisible();
});

When('user clicks on timeline', async function () {
    await sellerPlansPage.clickTimeline();
    await expect(sellerPlansPage.yourPaymentsOption).toBeVisible();
});

Then('user clicks on your payments', async function () {
    await sellerPlansPage.clickYourPayments();

    

    await sellerPlansPage.page.screenshot({
        path: 'screenshots/sellerPlan_Success.png',
        fullPage: false
    });
});

After(async function () {

    if (browser) {
        await browser.close();
    }
});