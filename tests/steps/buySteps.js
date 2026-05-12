// Import cucumber methods
const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');

// Import chromium browser from playwright
const { launchBrowser } = require('../utils/browserUtils');

// Import assertion library
const { expect } = require('@playwright/test');

// Import HomePage and searhcresultpage class
const HomePage = require('../pages/homePage');
const SearchResultPage = require('../pages/buy/searchResultPage');
const PropertyDetailsPage = require('../pages/buy/propertyDetailsPage');
setDefaultTimeout(60000);
let browser;
let page;
let homePage;
let searchResultPage;
let propertyDetailsPage;
let newTab;

// Runs before every scenario
Before(async function () {

    // Launch browser
    const browserName = process.env.BROWSER || 'chromium';

    browser = await launchBrowser(browserName);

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

    // Verify URL
    await expect(page).toHaveURL(/property/);

    // Create SearchResultPage object
    searchResultPage = new SearchResultPage(page);
});

Then('property cards should be displayed', async function () {

    await searchResultPage.verifyResultsLoaded();
});

When('user applies sort option {string}', async function (sortOption) {

    await searchResultPage.applySort(sortOption);
});

When('user applies furnishing filter {string}', async function (furnish) {

    await searchResultPage.furnishFilter(furnish);
});

When('user applies parking filter {string}', async function (parking) {

    await searchResultPage.parkingFilter(parking);
});


When('user opens property article {string}', async function (articleNumber) {

    // Open article and capture new tab
    newTab = await searchResultPage.openArticle(articleNumber);

    // Create PropertyDetailsPage object
    propertyDetailsPage = new PropertyDetailsPage(newTab);
});


Then('property details page should open', async function () {
    // Open article and capture new tab
    await propertyDetailsPage.verifyDetailsPage();
});


When('user clicks Schedule Visit button', async function () {

    await propertyDetailsPage.clickScheduleVisit();
});


// Select available date
When('user selects available visit date', async function () {

    await propertyDetailsPage.selectVisitDate();
});

// Select available time slot
When('user selects available time slot', async function () {

    await propertyDetailsPage.selectTimeSlot();
});

// Confirm booking
When('user confirms visit booking', async function () {

    await propertyDetailsPage.confirmVisitBooking();
});


// Verify booking confirmation
Then('booking confirmation should be displayed', async function () {

    await propertyDetailsPage.verifyBookingConfirmation();
});

Then('invalid locality validation message should appear',async function () {
    searchResultPage = new SearchResultPage(page);
    await searchResultPage.verifyErrorMessage();
});