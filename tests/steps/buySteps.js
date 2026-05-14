// Import cucumber methods
const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');

// Import assertion library
const { expect } = require('@playwright/test');

// Import page classes
const HomePage = require('../pages/HomePage');
const SearchResultPage = require('../pages/buy/searchResultPage');
const PropertyDetailsPage = require('../pages/buy/propertyDetailsPage');
setDefaultTimeout(60000);


// Open NoBroker website
Given('user opens NoBroker application', async function () {
    this.homePage = new HomePage(this.page);
    await this.homePage.openApplication();
});


// Click Buy tab
When('user clicks Buy tab', async function () {
    await this.homePage.clickBuyTab();
});


// Select city dynamically
When('user selects city {string}', async function (city) {
    await this.homePage.selectCity(city);
});


// Enter property location dynamically
When('user enters location {string}', async function (location) {
    await this.homePage.enterLocation(location);
});


// Select BHK dynamically
When('user selects {string} BHK filter', async function (bhk) {
    await this.homePage.selectBHK(bhk);
});


// Click Search button
When('user clicks Search button', async function () {
    await this.homePage.clickSearch();
});


// Verify results page opens
Then('property results page should open', async function () {
    // Wait for results page
    await this.page.waitForTimeout(3000);

    // Verify URL
    await expect(this.page).toHaveURL(/property/);

    // Create SearchResultPage object
    this.searchResultPage = new SearchResultPage(this.page);
});

Then('property cards should be displayed', async function () {
    await this.searchResultPage.verifyResultsLoaded();
});

When('user applies sort option {string}', async function (sortOption) {
    await this.searchResultPage.applySort(sortOption);
});

When('user applies furnishing filter {string}', async function (furnish) {
    await this.searchResultPage.furnishFilter(furnish);
});

When('user applies parking filter {string}', async function (parking) {
    await this.searchResultPage.parkingFilter(parking);
});


When('user opens property article {string}', async function (articleNumber) {
    // Open article and capture new tab
    this.newTab = await this.searchResultPage.openArticle(articleNumber);

    // Create PropertyDetailsPage object
    this.propertyDetailsPage = new PropertyDetailsPage(this.newTab);
});


Then('property details page should open', async function () {
    await this.propertyDetailsPage.verifyDetailsPage();
});


When('user clicks Schedule Visit button', async function () {
    await this.propertyDetailsPage.clickScheduleVisit();
});


// Select available date
When('user selects available visit date', async function () {
    await this.propertyDetailsPage.selectVisitDate();
});

// Select available time slot
When('user selects available time slot', async function () {
    await this.propertyDetailsPage.selectTimeSlot();
});

// Confirm booking
When('user confirms visit booking', async function () {
    await this.propertyDetailsPage.confirmVisitBooking();
});


// Verify booking confirmation
Then('booking confirmation should be displayed', async function () {
    await this.propertyDetailsPage.verifyBookingConfirmation();
});

Then('invalid locality validation message should appear', async function () {
    this.searchResultPage = new SearchResultPage(this.page);
    await this.searchResultPage.verifyErrorMessage();
});