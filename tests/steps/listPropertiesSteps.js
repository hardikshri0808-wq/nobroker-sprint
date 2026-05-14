const {Given,When,Then,setDefaultTimeout}=require('@cucumber/cucumber');
const { expect } =require('@playwright/test');
const {BuilderProject} = require('../pages/listPropertiesPages');
setDefaultTimeout(60000);

Given('builder project user launches NoBroker application',
    async function () {
        this.builderProjectPage = new BuilderProject(this.page);
        await this.page.goto('https://www.nobroker.in/');
        await this.page.waitForLoadState();
        await expect(this.page).toHaveURL('https://www.nobroker.in/');
    });

Given('user navigates to builder projects section',
    async function () {
        await expect(this.builderProjectPage.newBuilderProjectButton).toBeVisible();
        const [newPage] = await Promise.all([
            this.context.waitForEvent('page'),
            this.builderProjectPage.newBuilderProject()
        ]);
        this.builderProjectPage = new BuilderProject(newPage);
        await expect(newPage).toHaveURL(/builder-list/);
    });

Given(
    'user searches builder projects using {string} and {string}',
    async function (location, possession) {
        await expect(this.builderProjectPage.chooseDreamCity).toBeVisible();
        await this.builderProjectPage.selectDreamCity();
        await this.builderProjectPage.selectLocationTextField(location);
        await expect(this.builderProjectPage.locationTextField).toHaveValue(location,{timeout:20000});
        await this.builderProjectPage.selectPossession(possession);
        await expect(this.builderProjectPage.searchButton).toBeEnabled();
        await this.builderProjectPage.selectSearchButton();
    });

When('user opens a builder project',
    async function () {
        await expect(this.builderProjectPage.newLaunchProperties).toBeVisible();
        await this.builderProjectPage.newLaunchPropertiesList();
    });

Then('user should be able to view builder project details',
    async function () {
        await expect(this.builderProjectPage.showInterestDiv).toBeVisible();
    });

When('user expresses interest in the project',
    async function () {
        await this.builderProjectPage.showInterest();
        await expect(this.builderProjectPage.downloadBrochureDiv).toBeVisible();
    });

// Then('user should be able to access project brochure',
//     async function () {
//         await this.builderProjectPage.downloadBrochure();
//     });

When('user requests builder contact information',
    async function () {
        await expect(this.builderProjectPage.contactBuilderDiv).toBeVisible();
        await this.builderProjectPage.contactBuilder();
    });

Then('builder contact details should be accessible',
    async function () {
        await expect(this.builderProjectPage.contactBuilderDiv).toBeVisible();
    });

When('user explores project floor plans',
    async function () {
        await expect(this.builderProjectPage.FloorPlan).toBeVisible();
        await this.builderProjectPage.firstFloorPlanOfList();
    });

Then('floor plan details should be visible',
    async function () {
        await expect(this.builderProjectPage.cancelButton).toBeVisible();
        await this.builderProjectPage.cancelNavigation();
    });

When(
    'user explores project amenities and builder information',
    async function () {
        await expect(this.builderProjectPage.viewallAmenitiesButton).toBeVisible();
        await this.builderProjectPage.viewallAmenitiesSpan();
        // await expect(this.builderProjectPage.viewAboutProjectButton).toBeVisible();
        // await this.builderProjectPage.viewAboutProjectSpan();
    });

Then(
    'project amenities and builder details should be visible',
    async function () {
        await expect(this.builderProjectPage.viewDetailedComparison).toBeVisible();
    });

When('user compares builder projects',
    async function () {
        const [newPage] = await Promise.all([
            this.context.waitForEvent('page'),
            this.builderProjectPage.viewDetailedComparisonDiv()
        ]);
        this.builderProjectPage = new BuilderProject(newPage);
        await expect(newPage).toHaveURL(/comparison/);
        await this.builderProjectPage.likeForComparison();
        await this.builderProjectPage.addForComparison();
        await this.builderProjectPage.sendConparisonReport();
        await newPage.screenshot({path:`screenshots/comparisonReport.png`});
    });

Then(
    'comparison report should be generated successfully',
    async function () {
        await expect(this.builderProjectPage.page).toHaveURL(/comparison-report/);
    });