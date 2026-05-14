const {
    Given,
    When,
    Then,
    setDefaultTimeout
} = require('@cucumber/cucumber');

const { expect } = require('@playwright/test');
setDefaultTimeout(60000);

// IMPORT PAGE FILES
const HomePage = require('../pages/HomePage');
const PostPropertyPage = require('../pages/post/postPropertyPage');
const PropertyDetailsPage = require('../pages/post/propertyDetailsPage');
const LocalityDetailsPage = require('../pages/post/localityDetailsPage');
const ResaleDetailsPage = require('../pages/post/resaleDetailsPage');
const AmenitiesPage = require('../pages/post/amentiesPage');
const InfoPage = require('../pages/post/infoPage');


//  HOME PAGE 

Given('user opens NoBroker post property application', async function () {
    this.homePage = new HomePage(this.page);
    this.postPropertyPage = new PostPropertyPage(this.page);
    this.propertyDetailsPage = new PropertyDetailsPage(this.page);
    this.localityDetailsPage = new LocalityDetailsPage(this.page);
    this.resaleDetailsPage = new ResaleDetailsPage(this.page);
    this.amenitiesPage = new AmenitiesPage(this.page);
    this.infoPage = new InfoPage(this.page);

    await this.homePage.openApplication();
});


When('user opens post property menu', async function () {

    await this.homePage.openMenu();
});


When('user clicks Post Your Property button', async function () {

    await this.homePage.clickPostYourProperty();
});


//  POST PROPERTY PAGE     

When('user handles post property intro page', async function () {

    await this.postPropertyPage.handleIntroPage();
});


When('user selects post property city {string}', async function (city) {

    await this.postPropertyPage.selectCity(city);
});


When('user toggles post property WhatsApp updates', async function () {

    await this.postPropertyPage.toggleWhatsApp();
});


When('user selects post property ad type', async function () {

    await this.postPropertyPage.selectAdType();
});


When('user clicks post property Start Posting button', async function () {

    await this.postPropertyPage.startPosting();
});


//  PROPERTY DETAILS PAGE

When('user selects post property type {string}', async function (type) {

    await this.propertyDetailsPage.selectPropertyType(type);
});


When('user selects post property BHK type {string}', async function (type) {

    await this.propertyDetailsPage.selectBHKType(type);
});


When('user selects post property ownership type {string}', async function (type) {

    await this.propertyDetailsPage.selectOwnershipType(type);
});


When('user enters post property built up area {string}', async function (area) {

    await this.propertyDetailsPage.enterBuiltUpArea(area);
});


When('user selects post property age {string}', async function (age) {

    await this.propertyDetailsPage.selectPropertyAge(age);
});


When('user selects post property facing {string}', async function (facing) {

    await this.propertyDetailsPage.selectFacing(facing);
});


When('user selects post property number of floors {string}', async function (floor) {

    await this.propertyDetailsPage.selectNoOfFloor(floor);
});


When('user clicks post property details Save And Continue', async function () {

    await this.propertyDetailsPage.clickSaveAndContinue();
});


//  LOCALITY PAGE 

When('user enters post property locality details', async function (dataTable) {

    const data = dataTable.rowsHash();

    await this.localityDetailsPage.selectLocality(data.locality);

    await this.localityDetailsPage.fillLandmark(data.landmark);

});


When('user clicks post property locality Save And Continue', async function () {

    await this.localityDetailsPage.clickSaveAndContinue();
    await this.resaleDetailsPage.verifyResalePageLoaded();
    
});


//  RESALE DETAILS PAGE 

When('user enters post property expected price {string}', async function (price) {

    await this.resaleDetailsPage.fillExpectedPrice(price);
});


When('user selects post property available from date', async function () {

    await this.resaleDetailsPage.fillAvailableFromDate();
});


When('user selects post property furnishing type {string}', async function (type) {

    await this.resaleDetailsPage.selectFurnishingType(type);
});


When('user selects post property parking type {string}', async function (type) {

    await this.resaleDetailsPage.selectParkingType(type);
});


When('user enters post property description {string}', async function (description) {

    await this.resaleDetailsPage.writeDescription(description);
});


When('user clicks post property resale Save And Continue', async function () {

    await this.resaleDetailsPage.clickSaveAndContinue();
    await this.amenitiesPage.verifyAmentiesPageLoaded();
});


//  AMENITIES PAGE 

When('user selects {string} post property bathrooms', async function (bathrooms) {

    await this.amenitiesPage.bathRoomSelect(Number(bathrooms));
});


When('user selects {string} post property balconies', async function (balconies) {

    await this.amenitiesPage.balconySelect(Number(balconies));
});


When('user selects post property water supply {string}', async function (supply) {

    await this.amenitiesPage.selectWaterSupply(supply);
});


When('user selects post property power backup {string}', async function (backup) {

    await this.amenitiesPage.selectPowerBackup(backup);
});


When('user selects post property gym availability {string}', async function (gym) {

    await this.amenitiesPage.selectGym(gym === 'Yes');
});


When('user selects post property gated security availability {string}', async function (security) {

    await this.amenitiesPage.selectGatedSecurity(security === 'Yes');
});


When('user selects post property shower type {string}', async function (type) {

    await this.amenitiesPage.selectPropertyShower(type);
});


When('user clicks post property amenities Save And Continue', async function () {

    await this.amenitiesPage.clickSaveAndContinue();
    await this.infoPage.verifyInfoPageLoaded();
});


//  INFO PAGE 

When('user uploads post property photos', async function () {

    await this.infoPage.uploadPhotos();
    await this.infoPage.clickGallerySaveAndContinue();
});


When('user selects post property sale deed option {string}', async function (choice) {

    await this.infoPage.selectSaleDeed(choice);
});

// When('user selects post property completion certificate option {string}', async function (choice) {

//     await this.infoPage.selectCompletionCertificate(choice);
// });
// When('user selects post property khata option {string}', async function (choice) {

//     await this.infoPage.selectKhata(choice);
// });
When('user selects post property tax option {string}', async function (choice) {

    await this.infoPage.selectPropertyTaxPaid(choice);
});


When('user selects post property occupancy certificate option {string}', async function (choice) {

    await this.infoPage.selectOccupancyCertificate(choice);
});

When('user clicks post property additional info Save And Continue', async function () {

    await this.infoPage.clickSaveAndContinue();
});


When('user selects post property availability type {string}', async function (type) {

    await this.infoPage.selectAvailability(type);
});


When('user selects post property start time {string}', async function (time) {

    await this.infoPage.selectStartTime(time);
});


When('user selects post property end time {string}', async function (time) {

    await this.infoPage.selectEndTime(time);
});


When('user clicks post property Finish Posting button', async function () {

    await this.infoPage.clickFinishPosting();
});


Then('property should be posted successfully', async function () {

    await this.infoPage.verifyPosting();
});
