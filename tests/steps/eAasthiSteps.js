//eAasthiSteps.js
const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const EAasthiPage = require('../pages/eAasthiPage');

setDefaultTimeout(60 * 1000);

let eAasthiPage;

Given('eAasthi user opens NoBroker website', async function () {
    // Use the page from hooks.js
    eAasthiPage = new EAasthiPage(this.page);
    await eAasthiPage.openWebsite('https://www.nobroker.in/');
});


When('user clicks on e-AASTHI BBMP', async function () {
    await eAasthiPage.clickEAasthi();
    await expect(eAasthiPage.nameField).toBeVisible({ timeout: 10000 });
});

When('user enters easthi name {string}', async function (name) {
    await eAasthiPage.enterName(name);
    await expect(eAasthiPage.nameField).toHaveValue(name);
});

When('user enters easthi email {string}', async function (email) {
    await eAasthiPage.enterEmail(email);
    await expect(eAasthiPage.emailField).toHaveValue(email);
});

When('user enters easthi phone {string}', async function (phone) {
    await eAasthiPage.enterPhone(phone);
});

Then('user clicks on easthi submit button', async function () {
    await eAasthiPage.clickSubmit();

    
    await eAasthiPage.page.waitForTimeout(2000);


    console.log('e-AASTHI form submitted');

    await eAasthiPage.page.screenshot({ 
        path: 'screenshots/eAasthi_Success.png', 
        fullPage: false 
    });
});

Then('user should see validation error for {string}', async function (fieldName) {
    const errorLocator = await eAasthiPage.getValidationErrorForField(fieldName);
    await expect(errorLocator).toBeVisible({ timeout: 5000 });

    await eAasthiPage.page.screenshot({ 
        path: `screenshots/eAasthi_ValidationError_${fieldName}.png`, 
        fullPage: false 
    });
});