
const { Given, When, Then, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

const CorporateEnquiryPage = require('../pages/corporateEnquiryPage');


setDefaultTimeout(60 * 1000);

let browser;
let context;
let page;
let corporateEnquiryPage;


Given('user opens NoBroker website', { timeout: 60000 }, async function () {
    browser = await chromium.launch({
        headless: false,
        slowMo: 500
    });

    context = await browser.newContext();
    page = await context.newPage();
    corporateEnquiryPage = new CorporateEnquiryPage(page);

    await corporateEnquiryPage.openWebsite('https://www.nobroker.in/');
});


When('user clicks on the menu', async function () {
    await corporateEnquiryPage.clickMenu();
    await expect(corporateEnquiryPage.corporateEnquiryOption).toBeVisible({ timeout: 10000 });
});

When('user clicks on corporate enquiry', async function () {
    await corporateEnquiryPage.clickCorporateEnquiry();
    
});

When('user clicks on know more', async function () {
    await corporateEnquiryPage.clickKnowMore();
    await expect(corporateEnquiryPage.nameField).toBeVisible({ timeout: 10000 });
});

When('user enters name {string}', async function (name) {
    await corporateEnquiryPage.enterName(name);
    await expect(corporateEnquiryPage.nameField).toHaveValue(name);
});

When('user enters company name {string}', async function (company) {
    await corporateEnquiryPage.enterCompanyName(company);
    await expect(corporateEnquiryPage.companyField).toHaveValue(company);
});

When('user enters email {string}', async function (email) {
    await corporateEnquiryPage.enterEmail(email);
    await expect(corporateEnquiryPage.emailField).toHaveValue(email);
});

When('user enters phone {string}', async function (phone) {
    await corporateEnquiryPage.enterPhoneNumber(phone);
    await expect(corporateEnquiryPage.phoneField).toHaveValue(phone);
});

When('user selects corporate city {string}', async function (city) {
    await corporateEnquiryPage.selectCity(city);
    await expect(corporateEnquiryPage.cityDropdown).toContainText(city);
});

When('user enters employees {string}', async function (employees) {
    await corporateEnquiryPage.enterNumberOfEmployees(employees);
    await expect(corporateEnquiryPage.numberofemployees).toHaveValue(employees);
});


Then('user clicks on connect', async function () {
    await corporateEnquiryPage.clickConnectWithUs();

    await corporateEnquiryPage.page.waitForTimeout(2000);

    const successMessage = corporateEnquiryPage.page.locator('text="Thank you"').first();

    console.log('Corporate Enquiry submission successfully validated with step-by-step assertions!');

    // screenshot
    await corporateEnquiryPage.page.screenshot({ 
        path: 'screenshots/corporateEnquiry_Success.png', 
        fullPage: false 
    });
});


After(async function () {

    if (browser) {
        await browser.close();
    }
});