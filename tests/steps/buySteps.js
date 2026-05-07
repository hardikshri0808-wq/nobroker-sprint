// Import cucumber methods
const { Given, When, Then, Before, After } = require('@cucumber/cucumber');

// Import chromium browser from playwright
const { chromium } = require('playwright');

// Import assertion library
const { expect } = require('@playwright/test');

// Import HomePage class
const HomePage = require('../pages/HomePage');

let browser;
let page;
let homePage;


// Runs before every scenario
Before(async function () {

    // Launch browser
    browser = await chromium.launch({

        // Browser visible mode
        headless: false
    });

    // Open new page
    const context = await browser.newContext({
        storageState: 'tests/auth/authData.json'
    });

    page = await context.newPage();

    // Create object of HomePage class
    homePage = new HomePage(page);
});


// Runs after every scenario
After(async function () {

    // Close browser
    await browser.close();
});


// Open NoBroker website
Given('user opens NoBroker application', async function () {

    await homePage.openApplication();
});


// Click Buy tab
When('user clicks Buy tab', async function () {

    await homePage.clickBuyTab();
});


// Select city dynamically
When('user selects city {string}', async function (city) {

    await homePage.selectCity(city);
});


// Enter property location dynamically
When('user enters location {string}', async function (location) {

    await homePage.enterLocation(location);
});


// Select BHK dynamically
When('user selects {string} BHK filter', async function (bhk) {

    await homePage.selectBHK(bhk);
});


// Click Search button
When('user clicks Search button', async function () {

    await homePage.clickSearch();
});


// Verify results page opens
Then('property results page should open', async function () {

    // Wait for results page
    await page.waitForTimeout(3000);

    // Verify URL contains property
    await expect(page).toHaveURL(/property/);
});