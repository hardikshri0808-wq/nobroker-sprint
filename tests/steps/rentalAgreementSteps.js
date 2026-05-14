const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { rentalAgreement } = require('../pages/rentalAgreementPage');

setDefaultTimeout(60000);

Given('user launches NoBroker application', async function () {
    this.rental = new rentalAgreement(this.page);
    await this.rental.launchUrl('https://www.nobroker.in/');
    await expect(this.page).toHaveURL('https://www.nobroker.in/');
});

Given('user navigates to rental agreement service', async function () {
    await this.rental.scrollToNoBrokerServices();
    await expect(this.rental.rentalAgreementbutton).toBeVisible();
    const pagePromise = this.context.waitForEvent('page');
    await this.rental.rentalAgreementButtonClick();
    const newPage = await pagePromise;
    await newPage.waitForLoadState();
    this.rental = new rentalAgreement(newPage);
    await expect(newPage).toHaveURL(/rental-agreement/);
});

Given('user uploads rental agreement draft {string}', async function (filePath) {
    await expect(this.rental.uploadYourDraftdiv).toBeVisible();
    await this.rental.clickOnUPloadDraftDiv();
    await this.rental.uploadDocument(filePath);
    await expect(this.rental.overrideFewFieldsCheckbox).toBeVisible();
});

Given('user enables manual agreement editing', async function () {
    await expect(this.rental.cautionCancelclick).toBeVisible();
    await this.rental.cautionCancelButton();
    await this.rental.enableOverrideFieldCheckbox();
    await expect(this.rental.overrideFewFieldsCheckbox).toBeChecked();
});

When('user enters rental agreement details', async function () {
    await this.rental.fillRentAmount('45000');
    await expect(this.rental.rentAmount).toHaveValue('45000');
    await this.rental.fillRefundableDepositAmount('10000');
    await expect(this.rental.refundableDepositAmount).toHaveValue('10000');
    await this.rental.selectStampPaper();
    await this.rental.selectAgreementDuration();
});

When('user enters start date {string} {string}', async function (monthName, dateValue) {
    await this.rental.selectDate(monthName, dateValue);
    await this.rental.selectIAmRole();
});

Then('rental agreement details should be saved successfully', async function () {
    await expect(this.rental.saveAndContinueButton).toBeEnabled();
});

When('user enters landlord details {string} {string} {string}', async function (name, email, phone) {
    await this.rental.addLandlordName(name);
    await expect(this.rental.landlordName).toHaveValue(name);
    await this.rental.addLandlordEmail(email);
    await expect(this.rental.landlordEmail).toHaveValue(email);
    await this.rental.addLandlordPhone(phone);
    await expect(this.rental.landlordPhone).toHaveValue(phone);
});

When('user enters tenant details {string} {string} {string}', async function (name, email, phone) {
    await this.rental.addTenantName(name);
    await expect(this.rental.tenantName).toHaveValue(name);
    await this.rental.addTenantEmail(email);
    await expect(this.rental.tenantEmail).toHaveValue(email);
    await this.rental.addTenantPhone(phone);
    await expect(this.rental.tenantPhone).toHaveValue(phone);
    await this.rental.clickSaveAndContinueButton();
});

Then('user should be able to continue rental agreement process', async function () {
    await expect(this.rental.selectAgreementType).toBeVisible();
});

When('user selects agreement delivery preferences', async function () {
    await this.rental.clickSelectAgreementType();
    await this.rental.checkConfirmDetailsFilledCheckbox();
    await expect(this.rental.confirmDetailsFilledCheckbox).toBeChecked();
    await this.rental.selectAddAddressButton();
});

When('user enters delivery address details {string} {string} {string} {string} {string}', async function (name, email, phone, address, pin) {
    await this.rental.enterFullName(name);
    await expect(this.rental.fullName).toHaveValue(name);
    await this.rental.enterEmail(email);
    await expect(this.rental.email).toHaveValue(email);
    await this.rental.enterPhone(phone);
    await expect(this.rental.phone).toHaveValue(phone);
    await this.rental.enterDeliveryAddress(address);
    await expect(this.rental.deliveryAddress).toHaveValue(address);
    await this.rental.enterPinCode(pin);
    await expect(this.rental.pinCode).toHaveValue(pin);
    await this.rental.clickSaveAddressButton();
    await this.rental.chooseDeliveryType();
});

Then('payment section should be accessible', async function () {
    await expect(this.rental.makePaymentButton).toBeVisible();
});

When('user selects net banking payment method using {string}', async function (bank) {
    await expect(this.rental.makePaymentButton).toBeEnabled();
    await this.rental.clickMakePayment();
    await this.rental.clickViewAllNetBanking();
    await expect(this.rental.searchBank).toBeVisible();
    await this.rental.searchBankName(bank);
    await expect(this.rental.searchBank).toHaveValue(bank);
    await this.rental.selectValidBank();
    await this.rental.clickContinueButton();
    await this.rental.page.screenshot({path: `screenshots/payment-page.png`});
    await expect(this.rental.finalMakePaymentButton).toBeEnabled();
    await this.rental.clickFinalMakePayment();
});

Then('user should be redirected to payment page', async function () {
    await expect(this.rental.page).toHaveURL(/checkout/);
});


Given('user opens delivery address form', async function () {
    await this.rental.selectAddAddressButton();
    await expect(this.rental.fullNameLabel).toBeVisible();
});


When('user enters invalid full name {string}', async function (name) {
    await this.rental.enterFullName(name);
    await this.rental.page.keyboard.press('Tab');
});

Then('full name validation message should be visible', async function () {
    await expect(this.rental.invalidFullNameValidation).toBeVisible();
});

When('user enters invalid email {string}', async function (email) {
    await this.rental.enterEmail(email);
    await this.rental.page.keyboard.press('Tab');
});

Then('invalid email validation message should be visible', async function () {
    await expect(this.rental.invalidEmailValidation).toBeVisible();
});


When('user enters invalid phone number {string}', async function (phone) {
    await this.rental.enterPhone(phone);
    await this.rental.page.keyboard.press('Tab');
});

Then('invalid phone validation message should be visible', async function () {
    await expect(this.rental.invalidPhoneValidation).toBeVisible();
});


When('user leaves delivery address empty', async function () {
    await this.rental.enterDeliveryAddress('');
    await this.rental.clickSaveAddressButton();
});

Then('delivery address validation message should be visible', async function () {
    await expect(this.rental.requiredFieldValidationForDelivery).toBeVisible();
});


When('user leaves pin code empty', async function () {
    await this.rental.enterPinCode('');
    await this.rental.clickSaveAddressButton();
});

Then('pin code validation message should be visible', async function () {
    await expect(this.rental.requiredFieldValidationForDelivery).toBeVisible();
});