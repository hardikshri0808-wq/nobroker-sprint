const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const EAasthiPage = require('../pages/eAasthiPage');

setDefaultTimeout(60 * 1000);

Given('eAasthi user opens NoBroker website', async function () {
    this.eAasthiPage = new EAasthiPage(this.page);
    await this.eAasthiPage.openWebsite('https://www.nobroker.in/');
});


When('user clicks on e-AASTHI BBMP', async function () {
    await this.eAasthiPage.clickEAasthi();
    await expect(this.eAasthiPage.nameField).toBeVisible({ timeout: 10000 });
});

When('user enters easthi name {string}', async function (name) {
    await this.eAasthiPage.enterName(name);
    await expect(this.eAasthiPage.nameField).toHaveValue(name);
});

When('user enters easthi email {string}', async function (email) {
    await this.eAasthiPage.enterEmail(email);
    await expect(this.eAasthiPage.emailField).toHaveValue(email);
});

When('user enters easthi phone {string}', async function (phone) {
    await this.eAasthiPage.enterPhone(phone);
    await expect(this.eAasthiPage.phoneField).toHaveValue(phone);
});

Then('user clicks on easthi submit button', async function () {
    await this.eAasthiPage.clickSubmit();

    await this.eAasthiPage.page.waitForTimeout(2000);

    console.log('e-AASTHI form submitted');

    await this.eAasthiPage.page.screenshot({ 
        path: 'screenshots/eAasthi_Success.png', 
        fullPage: false 
    });
});

Then('user should see validation error for {string}', async function (fieldName) {
    const errorLocator = await this.eAasthiPage.getValidationErrorForField(fieldName);
    await expect(errorLocator).toBeVisible({ timeout: 5000 });

    await this.eAasthiPage.page.screenshot({ 
        path: `screenshots/eAasthi_ValidationError_${fieldName}.png`, 
        fullPage: false 
    });
});