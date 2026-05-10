const { rentalAgreement } = require('../pages/rentalAgreementPage');
const {Given,When,Then,BeforeAll,AfterAll,Before,setDefaultTimeout} = require('@cucumber/cucumber');
const {chromium,firefox,webkit} = require('playwright');
const {expect} = require('@playwright/test');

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
    context = await browser.newContext({storageState:'tests/auth/authData.json'});
    page = await context.newPage();
});

AfterAll(async () => {
    await page.close();
    await context.close();
    await browser.close();
});

Given('navigate to {string}', async function (url) {
    rental = new rentalAgreement(page);
    await rental.launchUrl(url);
    await expect(page).toHaveURL(url);
});

Given('scroll on home page from top to NoBroker services', async function () {
    await rental.scrollToNoBrokerServices();
    await expect(rental.rentalAgreementbutton).toBeVisible();
});

Given('click on Rental Agreement', async function () {
    const pagePromise = context.waitForEvent('page');
    await rental.rentalAgreementButtonClick();
    page = await pagePromise;
    await page.waitForLoadState();
    rental = new rentalAgreement(page);
    await expect(page).toHaveURL(/rental-agreement/);
});

Given('click on Upload your Draft', async function () {
    await expect(rental.uploadYourDraftdiv).toBeVisible();
    await rental.clickOnUPloadDraftDiv();
});

Given('upload document with pdf\\/docx format only {string}', async function (filePath) {
    await rental.uploadDocument(filePath);
    await expect(rental.overrideFewFieldsCheckbox).toBeVisible();
});

Given('click cancel for caution popup', async function () {
    await expect(rental.cautionCancelclick).toBeVisible();
    await rental.cautionCancelButton();
});

Given('click on I want to override few fields present in the uploaded document checkbox', async function () {
    await rental.enableOverrideFieldCheckbox();
    await expect(rental.overrideFewFieldsCheckbox).toBeChecked();
});

Given('enter rent amount {string}', async function (rentAmount) {
    await rental.fillRentAmount(rentAmount);
    await expect(rental.rentAmount).toHaveValue(rentAmount);
});

Given('enter Refundable Deposit Amount {string}', async function (depositAmount) {
    await rental.fillRefundableDepositAmount(depositAmount);
    await expect(rental.refundableDepositAmount).toHaveValue(depositAmount);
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
    await expect(rental.landlordName).toHaveValue(name);
});

Given('enter landlord email {string}', async function (email) {
    await rental.addLandlordEmail(email);
    await expect(rental.landlordEmail).toHaveValue(email);
});

Given('enter landlord phone {string}', async function (phone) {
    await rental.addLandlordPhone(phone);
    await expect(rental.landlordPhone).toHaveValue(phone);
});

Given('enter tenant name {string}', async function (name) {
    await rental.addTenantName(name);
    await expect(rental.tenantName).toHaveValue(name);
});

Given('enter tenant email {string}', async function (email) {
    await rental.addTenantEmail(email);
    await expect(rental.tenantEmail).toHaveValue(email);
});

Given('enter tenant phone {string}', async function (phone) {
    await rental.addTenantPhone(phone);
    await expect(rental.tenantPhone).toHaveValue(phone);
});

Given('click on save and continue', async function () {
    await expect(rental.saveAndContinueButton).toBeEnabled();
    await rental.clickSaveAndContinueButton();
    await expect(rental.selectAgreementType).toBeVisible();
});

Given('click on Get Digital Copy on your device popup', async function () {
    await rental.clickSelectAgreementType();
    await expect(rental.confirmDetailsFilledCheckbox).toBeVisible();
});

Given('click on I confirm the detail filled by me in the form is correct checkbox', async function () {
    await rental.checkConfirmDetailsFilledCheckbox();
    await expect(rental.confirmDetailsFilledCheckbox).toBeChecked();
});

Given('click on Add Address to add new address', async function () {
    await rental.selectAddAddressButton();
    await expect(rental.fullName).toBeVisible();
});

Given('enter valid Full name {string}', async function (name) {
    await rental.enterFullName(name);
    await expect(rental.fullName).toHaveValue(name);
});

Given('enter valid email {string}', async function (email) {
    await rental.enterEmail(email);
    await expect(rental.email).toHaveValue(email);
});

Given('enter valid phone {string}', async function (phone) {
    await rental.enterPhone(phone);
    await expect(rental.phone).toHaveValue(phone);
});

Given('enter valid delivery address {string}', async function (address) {
    await rental.enterDeliveryAddress(address);
    await expect(rental.deliveryAddress).toHaveValue(address);
});

Given('enter valid pin code {string}', async function (pin) {
    await rental.enterPinCode(pin);
    await expect(rental.pinCode).toHaveValue(pin);
});

Given('click on save for add delivery address', async function () {
    await rental.clickSaveAddressButton();
    await expect(rental.makePaymentButton).toBeVisible();
});

Given('choose Delivery Type as Standard Day Delivery', async function () {
    await rental.chooseDeliveryType();
});

Given('click on Make payment', async function () {
    await expect(rental.makePaymentButton).toBeVisible();
    await expect(rental.makePaymentButton).toBeEnabled();
    await rental.clickMakePayment();
});

Given('click on view all for net banking', async function () {
    await rental.clickViewAllNetBanking();
    await expect(rental.searchBank).toBeVisible();
});

Given('enter bank name for net banking {string}', async function (bank) {
    await rental.searchBankName(bank);
    await expect(rental.searchBank).toHaveValue(bank);
});

Given('click on valid bank from options', async function () {
    await rental.selectValidBank();
});

Given('click on continue', async function () {
    await expect(rental.continueButton).toBeEnabled();
    await rental.clickContinueButton();
});

Given('screenshot payment page', async function () {
    await rental.page.screenshot({path:`screenshots/payment-${Date.now()}.png`});
});

When('click on Make Payment', async function () {
    await expect(rental.finalMakePaymentButton).toBeEnabled();
    await rental.clickFinalMakePayment();
});

Then('redirected to payment page', async function () {
    await expect(page).toHaveURL(/checkout/);
});