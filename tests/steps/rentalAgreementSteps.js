const { rentalAgreement } = require('../pages/rentalAgreementPage');
const { Given, When, Then, BeforeAll, AfterAll, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');

let rental;
let browser, context, page;
setDefaultTimeout(60000);

const selectedBrowser = 'chromium';

BeforeAll(async () => {

    if (selectedBrowser === 'firefox') {

        browser = await firefox.launch({

            headless: false
        });

    }

    else if (selectedBrowser === 'webkit') {

        browser = await webkit.launch({

            headless: false
        });

    }

    else {

        browser = await chromium.launch({

            headless: false
        });
    }
});

Before(async () => {
    context = await browser.newContext({
        storageState: 'tests/auth/authData.json'
    });
    page = await context.newPage();
})

AfterAll(async () => {
    await page.close();
    await context.close();
    await browser.close();
})

Given('navigate to {string}', async function (url) {

    rental = new rentalAgreement(page);

    await rental.launchUrl(url);
});

Given('scroll on home page from top to NoBroker services', async function () {

    await rental.scrollToNoBrokerServices();
});

Given('click on Rental Agreement', async function () {

    const pagePromise = context.waitForEvent('page');
    await rental.rentalAgreementButtonClick();
    page = await pagePromise;
    await page.waitForLoadState();
    rental = new rentalAgreement(page);
});

Given('enter city of property {string}', async function (city) {

    await rental.searchCityByName(city);
});

Given('click on Upload your Draft', async function () {

    await rental.clickOnUPloadDraftDiv();
});

Given('upload document with pdf\\/docx format only {string}', async function (filePath) {

    await rental.uploadDocument(filePath);
});

Given('click cancel for caution popup', async function () {
    await rental.cautionCancelButton();
})

Given('click on I want to override few fields present in the uploaded document checkbox', async function () {

    await rental.enableOverrideFieldCheckbox();
});

Given('enter rent amount {string}', async function (rentAmount) {

    await rental.fillRentAmount(rentAmount);
});

Given('enter Refundable Deposit Amount {string}', async function (depositAmount) {

    await rental.fillRefundableDepositAmount(depositAmount);
});

Given('choose Select Stamp Paper Amount {string}', async function (stampAmount) {

    await rental.selectStampPaper(stampAmount);
});

Given('choose Agreement Duration {string}', async function (duration) {

    await rental.selectAgreementDuration(duration);
});

Given('choose agreement start date {string}', async function (date) {

    await rental.selectDate(date);
});

Given('choose I am option {string}', async function (role) {

    await rental.selectIAmRole(role);
});

Given('enter landlord name {string}', async function (name) {

    await rental.addLandlordName(name);
});

Given('enter landlord email {string}', async function (email) {

    await rental.addLandlordEmail(email);
});

Given('enter landlord phone {string}', async function (phone) {

    await rental.addLandlordPhone(phone);
});

Given('enter tenant name {string}', async function (name) {

    await rental.addTenantName(name);
});

Given('enter tenant email {string}', async function (email) {

    await rental.addTenantEmail(email);
});

Given('enter tenant phone {string}', async function (phone) {

    await rental.addTenantPhone(phone);
});

Given('click on save and continue', async function () {

    await rental.clickSaveAndContinueButton();
});

Given('click on Get Digital Copy on your device popup', async function () {

    await rental.clickSelectAgreementType();
});

Given('click on I confirm the detail filled by me in the form is correct checkbox', async function () {

    await rental.checkConfirmDetailsFilledCheckbox();
});

Given('click on Add Address to add new address', async function () {

    await rental.selectAddAddressButton();
});

Given('enter valid Full name {string}', async function (name) {

    await rental.enterFullName(name);
});

Given('enter valid email {string}', async function (email) {

    await rental.enterEmail(email);
});

Given('enter valid phone {string}', async function (phone) {

    await rental.enterPhone(phone);
});

Given('enter valid delivery address {string}', async function (address) {

    await rental.enterDeliveryAddress(address);
});

Given('enter valid pin code {string}', async function (pin) {

    await rental.enterPinCode(pin);
});

Given('click on save for add delivery address', async function () {

    await rental.clickSaveAddressButton();
});

Given('choose Delivery Type as Standard Day Delivery', async function () {

    await rental.chooseDeliveryType();
});

Given('click on Make payment', async function () {

    await rental.clickMakePayment();
});

Given('click on view all for net banking', async function () {

    await rental.clickViewAllNetBanking();
});

Given('enter bank name for net banking {string}', async function (bank) {

    await rental.searchBankName(bank);
});

Given('click on valid bank from options', async function () {

    await rental.selectValidBank();
});

Given('click on continue', async function () {

    await rental.clickContinueButton();
});

When('click on Make Payment', async function () {

    await rental.clickFinalMakePayment();
});

Given('screenshot payment page', async function () {

    await rental.page.screenshot({ path: 'screenshots/payment-page.png' });
});

Then('redirected to payment page', async function () {

    await expect(rental.page.url()).toContain('https://checkout.nobroker.in/checkout');
});
