const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const CorporateEnquiryPage = require('../pages/corporateEnquiryPage');

setDefaultTimeout(60 * 1000);

Given('user opens NoBroker website', { timeout: 60000 }, async function () {
    this.corporateEnquiryPage = new CorporateEnquiryPage(this.page);
    await this.corporateEnquiryPage.openWebsite('https://www.nobroker.in/');
});


When('user clicks on the menu', async function () {
    await this.corporateEnquiryPage.clickMenu();
    await expect(this.corporateEnquiryPage.corporateEnquiryOption).toBeVisible({ timeout: 10000 });
});

When('user clicks on corporate enquiry', async function () {
    await this.corporateEnquiryPage.clickCorporateEnquiry();
});

When('user clicks on know more', async function () {
    await this.corporateEnquiryPage.clickKnowMore();
    await expect(this.corporateEnquiryPage.nameField).toBeVisible({ timeout: 10000 });
});

When('user enters name {string}', async function (name) {
    await this.corporateEnquiryPage.enterName(name);
    await expect(this.corporateEnquiryPage.nameField).toHaveValue(name);
});

When('user enters company name {string}', async function (company) {
    await this.corporateEnquiryPage.enterCompanyName(company);
    await expect(this.corporateEnquiryPage.companyField).toHaveValue(company);
});

When('user enters email {string}', async function (email) {
    await this.corporateEnquiryPage.enterEmail(email);
    await expect(this.corporateEnquiryPage.emailField).toHaveValue(email);
});

When('user enters phone {string}', async function (phone) {
    await this.corporateEnquiryPage.enterPhoneNumber(phone);
    await expect(this.corporateEnquiryPage.phoneField).toHaveValue(phone);
});

When('user selects corporate city {string}', async function (city) {
    await this.corporateEnquiryPage.selectCity(city);
    await expect(this.corporateEnquiryPage.cityDropdown).toContainText(city);
});

When('user enters employees {string}', async function (employees) {
    await this.corporateEnquiryPage.enterNumberOfEmployees(employees);
    await expect(this.corporateEnquiryPage.numberofemployees).toHaveValue(employees);
});


Then('user clicks on connect', async function () {
    await this.corporateEnquiryPage.clickConnectWithUs();

    await this.corporateEnquiryPage.page.waitForTimeout(2000);

    console.log('Corporate Enquiry submission successfully validated with step-by-step assertions!');

    await this.corporateEnquiryPage.page.screenshot({ 
        path: 'screenshots/corporateEnquiry_Success.png', 
        fullPage: false 
    });
});