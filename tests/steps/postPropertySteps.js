const {
    Given,
    When,
    Then,
    Before,
    After,
    setDefaultTimeout
} = require('@cucumber/cucumber');

const { launchBrowser } = require('../utils/browserUtils');

const { expect } = require('@playwright/test');
setDefaultTimeout(60000);
// IMPORT PAGE FILES
const HomePage = require('../pages/homePage');
const PostPropertyPage = require('../pages/post/postPropertyPage');
const PropertyDetailsPage = require('../pages/post/propertyDetailsPage');
const LocalityDetailsPage = require('../pages/post/localityDetailsPage');
const ResaleDetailsPage = require('../pages/post/resaleDetailsPage');
const AmenitiesPage = require('../pages/post/amentiesPage');
const InfoPage = require('../pages/post/infoPage');


let browser;
let context;
let page;

let homePage;
let postPropertyPage;
let propertyDetailsPage;
let localityDetailsPage;
let resaleDetailsPage;
let amenitiesPage;
let infoPage;


Before(async function () {

    const browserName = process.env.BROWSER || 'chromium';
    
    browser = await launchBrowser(browserName);

    context = await browser.newContext({
        storageState: 'tests/auth/authData.json'
    });


    page = await context.newPage();

    homePage = new HomePage(page);
    postPropertyPage = new PostPropertyPage(page);
    propertyDetailsPage = new PropertyDetailsPage(page);
    localityDetailsPage = new LocalityDetailsPage(page);
    resaleDetailsPage = new ResaleDetailsPage(page);
    amenitiesPage = new AmenitiesPage(page);
    infoPage = new InfoPage(page);
});

After(async function () {
    await browser.close();
});


//  HOME PAGE 

Given('user opens NoBroker post property application', async function () {

    await homePage.openApplication();
});


When('user opens post property menu', async function () {

    await homePage.openMenu();
});


When('user clicks Post Your Property button', async function () {

    await homePage.clickPostYourProperty();
});


//  POST PROPERTY PAGE     

When('user handles post property intro page', async function () {

    await postPropertyPage.handleIntroPage();
});


When('user selects post property city {string}', async function (city) {

    await postPropertyPage.selectCity(city);
});


When('user toggles post property WhatsApp updates', async function () {

    await postPropertyPage.toggleWhatsApp();
});


When('user selects post property ad type', async function () {

    await postPropertyPage.selectAdType();
});


When('user clicks post property Start Posting button', async function () {

    await postPropertyPage.startPosting();
});


//  PROPERTY DETAILS PAGE

When('user selects post property type {string}', async function (type) {

    await propertyDetailsPage.selectPropertyType(type);
});


When('user selects post property BHK type {string}', async function (type) {

    await propertyDetailsPage.selectBHKType(type);
});


When('user selects post property ownership type {string}', async function (type) {

    await propertyDetailsPage.selectOwnershipType(type);
});


When('user enters post property built up area {string}', async function (area) {

    await propertyDetailsPage.enterBuiltUpArea(area);
});


When('user selects post property age {string}', async function (age) {

    await propertyDetailsPage.selectPropertyAge(age);
});


When('user selects post property facing {string}', async function (facing) {

    await propertyDetailsPage.selectFacing(facing);
});


When('user selects post property number of floors {string}', async function (floor) {

    await propertyDetailsPage.selectNoOfFloor(floor);
});


When('user clicks post property details Save And Continue', async function () {

    await propertyDetailsPage.clickSaveAndContinue();
});


//  LOCALITY PAGE 

When('user enters post property locality details', async function (dataTable) {

    const data = dataTable.rowsHash();

    await localityDetailsPage.selectLocality(data.locality);

    await localityDetailsPage.fillLandmark(data.landmark);

});


When('user clicks post property locality Save And Continue', async function () {

    await localityDetailsPage.clickSaveAndContinue();
    await resaleDetailsPage.verifyResalePageLoaded();
    
});


//  RESALE DETAILS PAGE 

When('user enters post property expected price {string}', async function (price) {

    await resaleDetailsPage.fillExpectedPrice(price);
});


When('user selects post property available from date', async function () {

    await resaleDetailsPage.fillAvailableFromDate();
});


When('user selects post property furnishing type {string}', async function (type) {

    await resaleDetailsPage.selectFurnishingType(type);
});


When('user selects post property parking type {string}', async function (type) {

    await resaleDetailsPage.selectParkingType(type);
});


When('user enters post property description {string}', async function (description) {

    await resaleDetailsPage.writeDescription(description);
});


When('user clicks post property resale Save And Continue', async function () {

    await resaleDetailsPage.clickSaveAndContinue();
    await amenitiesPage.verifyAmentiesPageLoaded();
});


//  AMENITIES PAGE 

When('user selects {string} post property bathrooms', async function (bathrooms) {

    await amenitiesPage.bathRoomSelect(Number(bathrooms));
});


When('user selects {string} post property balconies', async function (balconies) {

    await amenitiesPage.balconySelect(Number(balconies));
});


When('user selects post property water supply {string}', async function (supply) {

    await amenitiesPage.selectWaterSupply(supply);
});


When('user selects post property power backup {string}', async function (backup) {

    await amenitiesPage.selectPowerBackup(backup);
});


When('user selects post property gym availability {string}', async function (gym) {

    await amenitiesPage.selectGym(gym === 'Yes');
});


When('user selects post property gated security availability {string}', async function (security) {

    await amenitiesPage.selectGatedSecurity(security === 'Yes');
});


When('user selects post property shower type {string}', async function (type) {

    await amenitiesPage.selectPropertyShower(type);
});


When('user clicks post property amenities Save And Continue', async function () {

    await amenitiesPage.clickSaveAndContinue();
    await infoPage.verifyInfoPageLoaded();
});


//  INFO PAGE 

When('user uploads post property photos', async function () {

    await infoPage.uploadPhotos();
    await infoPage.clickGallerySaveAndContinue();
});


When('user selects post property sale deed option {string}', async function (choice) {

    await infoPage.selectSaleDeed(choice);
});

// When('user selects post property completion certificate option {string}', async function (choice) {

//     await infoPage.selectCompletionCertificate(choice);
// });
// When('user selects post property khata option {string}', async function (choice) {

//     await infoPage.selectKhata(choice);
// });
When('user selects post property tax option {string}', async function (choice) {

    await infoPage.selectPropertyTaxPaid(choice);
});


When('user selects post property occupancy certificate option {string}', async function (choice) {

    await infoPage.selectOccupancyCertificate(choice);
});

When('user clicks post property additional info Save And Continue', async function () {

    await infoPage.clickSaveAndContinue();
});


When('user selects post property availability type {string}', async function (type) {

    await infoPage.selectAvailability(type);
});


When('user selects post property start time {string}', async function (time) {

    await infoPage.selectStartTime(time);
});


When('user selects post property end time {string}', async function (time) {

    await infoPage.selectEndTime(time);
});


When('user clicks post property Finish Posting button', async function () {

    await infoPage.clickFinishPosting();
});


Then('property should be posted successfully', async function () {

    await infoPage.verifyPosting();
});
