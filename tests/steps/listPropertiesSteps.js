const {Given,When,Then,setDefaultTimeout}=require('@cucumber/cucumber');
const { expect } =require('@playwright/test');
const {BuilderProject} = require('../pages/listPropertiesPages');
let builderProjectPage;
setDefaultTimeout(60000);

Given('user launches NoBroker application',
    async function () {
        builderProjectPage = new BuilderProject(this.page);
        await this.page.goto('https://www.nobroker.in/');
        await this.page.waitForLoadState();
        await expect(this.page).toHaveURL('https://www.nobroker.in/');
    });

Given('user navigates to builder projects section',
    async function () {
        await expect(builderProjectPage.newBuilderProjectButton).toBeVisible();
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            builderProjectPage.newBuilderProject()
        ]);
        page = newPage;
        builderProjectPage =new BuilderProject(page);
        await expect(page).toHaveURL(/builder-list/);
    });

Given(
    'user searches builder projects using {string} and {string}',
    async function (location, possession) {
        await expect(builderProjectPage.chooseDreamCity).toBeVisible();
        await builderProjectPage.selectDreamCity();
        await builderProjectPage.selectLocationTextField(location);
        await expect(builderProjectPage.locationTextField).toHaveValue(location);
        await builderProjectPage.selectPossession(possession);
        await expect(builderProjectPage.searchButton).toBeEnabled();
        await builderProjectPage.selectSearchButton();
    });

When('user opens a builder project',
    async function () {
        await expect(builderProjectPage.newLaunchProperties).toBeVisible();
        await builderProjectPage.newLaunchPropertiesList();
    });

Then('user should be able to view builder project details',
    async function () {
        await expect(builderProjectPage.showInterestDiv).toBeVisible();
    });

When('user expresses interest in the project',
    async function () {
        await builderProjectPage.showInterest();
        await expect(builderProjectPage.downloadBrochureDiv).toBeVisible();
    });

Then('user should be able to access project brochure',
    async function () {
        await builderProjectPage.downloadBrochure();
    });

When('user requests builder contact information',
    async function () {
        await expect(builderProjectPage.contactBuilderDiv).toBeVisible();
        await builderProjectPage.contactBuilder();
    });

Then('builder contact details should be accessible',
    async function () {
        await expect(builderProjectPage.contactBuilderDiv).toBeVisible();
    });

When('user explores project floor plans',
    async function () {
        await expect(builderProjectPage.FloorPlan).toBeVisible();
        await builderProjectPage.firstFloorPlanOfList();
    });

Then('floor plan details should be visible',
    async function () {
        await expect(builderProjectPage.cancelButton).toBeVisible();
        await builderProjectPage.cancelNavigation();
    });

When(
    'user explores project amenities and builder information',
    async function () {
        await expect(builderProjectPage.viewallAmenitiesButton).toBeVisible();
        await builderProjectPage.viewallAmenitiesSpan();
        await expect(builderProjectPage.viewAboutProjectButton).toBeVisible();
        await builderProjectPage.viewAboutProjectSpan();
    });

Then(
    'project amenities and builder details should be visible',
    async function () {
        await expect(builderProjectPage.viewDetailedComparison).toBeVisible();
    });

When('user compares builder projects',
    async function () {
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            builderProjectPage.viewDetailedComparisonDiv()
        ]);
        page = newPage;
        builderProjectPage =new BuilderProject(page);
        await expect(page).toHaveURL(/comparison/);
        await builderProjectPage.likeForComparison();
        await builderProjectPage.addForComparison();
        await builderProjectPage.sendConparisonReport();
        await page.screenshot({path:`screenshots/comparisonReport.png`});
    });

Then(
    'comparison report should be generated successfully',
    async function () {
        await expect(page).toHaveURL(/comparison-report/);
    });