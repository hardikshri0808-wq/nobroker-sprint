// const { Given, When, Then } = require('@cucumber/cucumber');
// const { expect } = require('@playwright/test');
// const CommercialPage = require('../pages/CommercialPage');

// let pageObj;

// Given('the user is already logged in using stored session state', async function () {
//     pageObj = new CommercialPage(this.page);
// });

// Given('the user is on the NoBroker homepage', async function () {
//     await pageObj.openApplication();
// });

// When('the user navigates to the Commercial Properties tab', async function () {
//     await pageObj.goToCommercial();
// });

// Then('the commercial properties section should be displayed', async function () {
//     await expect(this.page).toHaveURL(/commercial/);
// });

// When('the user enters {string} in the city field', async function (city) {
//     await pageObj.selectCity(city);
// });

// When('the user enters {string} in the locality field', async function (locality) {
//     await pageObj.enterLocality(locality);
// });

// Then('the location fields should be populated with entered values', async function () {
//     await expect(pageObj.searchBox).not.toBeEmpty();
// });

// When('the user applies filter "Property Type" with value {string}', async function (type) {
//     await pageObj.selectPropertyType(type);
// });

// Then('the selected filters should be visible on the filter panel', async function () {
//     // Simple validation (can improve later)
//     await expect(this.page.locator('body')).toContainText('Property Type');
// });

// When('the user clicks the Search button', async function () {
//     await pageObj.clickSearch();
// });

// When('the user applies sorting by {string}', async function (sortBy) {
//     await pageObj.applySort(sortBy);
// });

// Then('the listings should be reordered accordingly', async function () {
//     await expect(this.page.locator('body')).toBeVisible();
// });

// When('the user selects the first available commercial property', async function () {
//     await pageObj.selectFirstProperty();
// });

// Then('the property details page should be displayed', async function () {
//     await expect(this.page).toHaveURL(/property/);
// });

// When('the user clicks on "Get Owner Details"', async function () {
//     await pageObj.clickGetOwnerDetails();
// });

// Then('the owner contact details should be revealed', async function () {
//     await expect(this.page.locator('body')).toContainText('Contact');
// });

// When('the user clicks on "Confirm Booking"', async function () {
//     await pageObj.clickConfirmBooking();
// });

// Then('the booking confirmation dialog should appear', async function () {
//     await expect(pageObj.bookingDialog).toBeVisible();
// });

// Then('the user confirms the booking details', async function () {
//     await pageObj.confirmBooking();
// });

// Then('a booking confirmation message should be displayed', async function () {
//     await expect(this.page.locator('body')).toContainText('confirmed');
// });

// Then('a booking reference number should be generated', async function () {
//     await expect(this.page.locator('body')).toContainText('Reference');
// });

// When('the user navigates to "My Bookings"', async function () {
//     await pageObj.goToMyBookings();
// });

// Then('the confirmed booking should be visible in the bookings list', async function () {
//     await expect(pageObj.bookingItem).toBeVisible();
// });

// Then('the booking status should be {string}', async function (status) {
//     await expect(pageObj.bookingItem).toContainText(status);
// });




// // const { Given, When, Then } = require('@cucumber/cucumber');
// // const { expect } = require('@playwright/test');
// // const CommercialPg = require('../pages/commercialpage');

// // let commePage;

// // Given('the user navigates to the Commercial Properties tab', async function() {
// //     if (!commePage) {
// //         commePage = new CommercialPg(this.page);
// //     }
// //     await commePage.OpenApplication();
// // });

// // Then('the commercial properties section should be displayed', async function() {
// //     await expect(this.page).toHaveURL(/.*commercial.*/);
// // });

// // When('user navigates the commercial tab', async function() {
// //     if (!commePage) {
// //         commePage = new CommercialPg(this.page);
// //     }
// //     await commePage.commercialTab();
// // });

// // When('the user enters {string} in the city field', async function(city) {
// //     if (!commePage) {
// //         commePage = new CommercialPg(this.page);
// //     }
// //     await commePage.citySelect(city);
// // });

// // When('the user enters {string} in the locality field', async function(area) {
// //     if (!commePage) {
// //         commePage = new CommercialPg(this.page);
// //     }
// //     await commePage.enterLocality(area);
// // });

// // Then('the location fields should be populated with entered values', async function() {
// //     const cityValue = await commePage.getCityValue();
// //     const localityValue = await commePage.getLocalityValue();
// //     expect(cityValue).toBeTruthy();
// //     expect(localityValue).toBeTruthy();
// // });

// // When('the user applies filter "Property Type" with value {string}', async function(propertyType) {
// //     if (!commePage) {
// //         commePage = new CommercialPg(this.page);
// //     }
// //     await commePage.selectPropertyType(propertyType);
// // });

// // When('the user applies filter "Furnishing" with value {string}', async function(furnishing) {
// //     if (!commePage) {
// //         commePage = new CommercialPg(this.page);
// //     }
// //     await commePage.selectFurnishing(furnishing);
// // });

// // Then('the selected filters should be visible on the filter panel', async function(){
// //     await expect(commePage.getSelectedFilters()).toContain('Property Type');
// // });

// // When('the user clicks the Search button', async function() {
// //     if (!commePage) {
// //         commePage = new CommercialPg(this.page);
// //     }
// //     await commePage.SearchBTN.click();

// //     await expect(this.page).toHaveURL(/.*search.*/);
// // });



