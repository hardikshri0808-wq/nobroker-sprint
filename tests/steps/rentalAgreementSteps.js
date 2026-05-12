const { Given, When, Then, BeforeAll, AfterAll, Before, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');
const { expect } = require('@playwright/test');
const { rentalAgreement } = require('../pages/rentalAgreementPage');

let rental;
let browser, context, page;
const selectedBrowser = 'chromium';
setDefaultTimeout(60000);

BeforeAll(async () => {
    if (selectedBrowser === 'firefox') {
        browser = await firefox.launch({headless: false});
    } else if (selectedBrowser === 'webkit') {
        browser = await webkit.launch({headless: false});
    } else {
        browser = await chromium.launch({headless: false});
    }
});

Before(async () => {
    context = await browser.newContext({storageState: 'tests/auth/authData.json'});
    page = await context.newPage();
    rental = new rentalAgreement(page);
});

AfterAll(async () => {
    await page.close();
    await context.close();
    await browser.close();
});

Given('user launches NoBroker application', async function () {
    await rental.launchUrl('https://www.nobroker.in/');
    await expect(page).toHaveURL('https://www.nobroker.in/');
});

Given('user navigates to rental agreement service', async function () {
    await rental.scrollToNoBrokerServices();
    await expect(rental.rentalAgreementbutton).toBeVisible();
    const pagePromise = context.waitForEvent('page');
    await rental.rentalAgreementButtonClick();
    page = await pagePromise;
    await page.waitForLoadState();
    rental = new rentalAgreement(page);
    await expect(page).toHaveURL(/rental-agreement/);
});

Given('user uploads rental agreement draft {string}', async function (filePath) {
    await expect(rental.uploadYourDraftdiv).toBeVisible();
    await rental.clickOnUPloadDraftDiv();
    await rental.uploadDocument(filePath);
    await expect(rental.overrideFewFieldsCheckbox).toBeVisible();
});

Given('user enables manual agreement editing', async function () {
    await expect(rental.cautionCancelclick).toBeVisible();
    await rental.cautionCancelButton();
    await rental.enableOverrideFieldCheckbox();
    await expect(rental.overrideFewFieldsCheckbox).toBeChecked();
});

When('user enters rental agreement details', async function () {
    await rental.fillRentAmount('45000');
    await expect(rental.rentAmount).toHaveValue('45000');
    await rental.fillRefundableDepositAmount('10000');
    await expect(rental.refundableDepositAmount).toHaveValue('10000');
    await rental.selectStampPaper();
    await rental.selectAgreementDuration();
});

When('user enters start date {string} {string}', async function (monthName,dateValue) {
    await rental.selectDate(monthName,dateValue);
    await rental.selectIAmRole();
})

Then('rental agreement details should be saved successfully', async function () {
    await expect(rental.saveAndContinueButton).toBeEnabled();
});

When('user enters landlord details {string} {string} {string}', async function (name, email, phone) {
    await rental.addLandlordName(name);
    await expect(rental.landlordName).toHaveValue(name);
    await rental.addLandlordEmail(email);
    await expect(rental.landlordEmail).toHaveValue(email);
    await rental.addLandlordPhone(phone);
    await expect(rental.landlordPhone).toHaveValue(phone);
});

When('user enters tenant details {string} {string} {string}', async function (name, email, phone) {
    await rental.addTenantName(name);
    await expect(rental.tenantName).toHaveValue(name);
    await rental.addTenantEmail(email);
    await expect(rental.tenantEmail).toHaveValue(email);
    await rental.addTenantPhone(phone);
    await expect(rental.tenantPhone).toHaveValue(phone);
    await rental.clickSaveAndContinueButton();
});

Then('user should be able to continue rental agreement process', async function () {
    await expect(rental.selectAgreementType).toBeVisible();
});

When('user selects agreement delivery preferences', async function () {
    await rental.clickSelectAgreementType();
    await rental.checkConfirmDetailsFilledCheckbox();
    await expect(rental.confirmDetailsFilledCheckbox).toBeChecked();
    await rental.selectAddAddressButton();
});

When('user enters delivery address details {string} {string} {string} {string} {string}', async function (name, email, phone, address, pin) {
    await rental.enterFullName(name);
    await expect(rental.fullName).toHaveValue(name);
    await rental.enterEmail(email);
    await expect(rental.email).toHaveValue(email);
    await rental.enterPhone(phone);
    await expect(rental.phone).toHaveValue(phone);
    await rental.enterDeliveryAddress(address);
    await expect(rental.deliveryAddress).toHaveValue(address);
    await rental.enterPinCode(pin);
    await expect(rental.pinCode).toHaveValue(pin);
    await rental.clickSaveAddressButton();
    await rental.chooseDeliveryType();
});

Then('payment section should be accessible', async function () {
    await expect(rental.makePaymentButton).toBeVisible();
});

When('user selects net banking payment method using {string}', async function (bank) {
    await expect(rental.makePaymentButton).toBeEnabled();
    await rental.clickMakePayment();
    await rental.clickViewAllNetBanking();
    await expect(rental.searchBank).toBeVisible();
    await rental.searchBankName(bank);
    await expect(rental.searchBank).toHaveValue(bank);
    await rental.selectValidBank();
    await rental.clickContinueButton();
    await rental.page.screenshot({path: `screenshots/payment-page.png`});
    await expect(rental.finalMakePaymentButton).toBeEnabled();
    await rental.clickFinalMakePayment();
});

Then('user should be redirected to payment page', async function () {
    await expect(page).toHaveURL(/checkout/);
});


Given('user opens delivery address form', async function () {

    await rental.selectAddAddressButton();
    await expect(rental.fullNameLabel).toBeVisible();
});


When('user enters invalid full name {string}', async function (name) {

    await rental.enterFullName(name);
    await rental.page.keyboard.press('Tab');
});

Then('full name validation message should be visible', async function () {

    await expect(rental.invalidFullNameValidation).toBeVisible();
});

When('user enters invalid email {string}', async function (email) {

    await rental.enterEmail(email);
    await rental.page.keyboard.press('Tab');
});

Then('invalid email validation message should be visible', async function () {

    await expect(rental.invalidEmailValidation).toBeVisible();
});


When('user enters invalid phone number {string}', async function (phone) {

    await rental.enterPhone(phone);
    await rental.page.keyboard.press('Tab');
});

Then('invalid phone validation message should be visible', async function () {

    await expect(rental.invalidPhoneValidation).toBeVisible();
});


When('user leaves delivery address empty', async function () {

    await rental.enterDeliveryAddress('');
    await rental.clickSaveAddressButton();
});

Then('delivery address validation message should be visible', async function () {

    await expect(rental.requiredFieldValidationForDelivery).toBeVisible();
});


When('user leaves pin code empty', async function () {

    await rental.enterPinCode('');
    await rental.clickSaveAddressButton();
});

Then('pin code validation message should be visible', async function () {

    await expect(rental.requiredFieldValidationForDelivery).toBeVisible();
});