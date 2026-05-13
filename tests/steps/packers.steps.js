const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const PackersMoversPage = require('../pages/packers.page');
const CommercialPage = require('../pages/commercialpage')
let packersPage;
Given('user opens the NoBroker website', async function () {
    // Create fresh page object each time to use current context
    packersPage = new PackersMoversPage(this.page);
    await packersPage.openSite();
});

When('user navigates to Packers and Movers', async function () {
    const commercialpage = new CommercialPage(this.page);
    await commercialpage.selectPackersAndMovers();
});

When('user enters city as {string}', async function (city) {
    await packersPage.SelectCity(city);
    await expect(packersPage.page).toHaveURL(/.*nobroker.*|.*packers.*/);
});

When('user enters shifting from {string} to {string}', async function (fromLocation, toLocation) {
    await packersPage.shiftingDetails(fromLocation, toLocation);
});

When('user adds furniture {string}', async function (item) {
    await packersPage.ItemSearch(item);
});

When('user selects a time slot', async function () {
    await packersPage.SelectSlot();
});

Then('user should get the quote', async function () {
    const quote = await packersPage.getQuote();
    const expQuote = await packersPage.ExpectedQuote()
    expect(quote).toBeTruthy();
    expect(quote).toContain(expQuote);
    
});

Then('the Packers and Movers form should be visible', async function () {
    const cityField = packersPage.page.getByPlaceholder('Select your city');
    const isVisible = await cityField.isVisible({ timeout: 3000 });
    expect(isVisible).toBeTruthy();
});