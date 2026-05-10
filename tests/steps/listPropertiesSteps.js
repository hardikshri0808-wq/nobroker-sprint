const {Given,Then,BeforeAll,AfterAll,Before,setDefaultTimeout}=require('@cucumber/cucumber');
const { expect }=require('@playwright/test');
const {chromium,firefox,webkit}=require('playwright');
const {BuilderProject}=require('../pages/listPropertiesPages');

let browser, context, page;
let builderProjectPage;
const selectedBrowser = 'chromium';
setDefaultTimeout(60000);

BeforeAll(async () => {
    if (selectedBrowser === 'firefox') {
        browser = await firefox.launch({headless: false});
    }
    else if (selectedBrowser === 'webkit') {
        browser = await webkit.launch({headless: false});
    }
    else {
        browser = await chromium.launch({headless: false});
    }
});

Before(async () => {
    context = await browser.newContext({storageState:'tests/auth/authData.json'});
    page = await context.newPage();
    builderProjectPage =new BuilderProject(page);
});

AfterAll(async () => {
    await page.close();
    await context.close();
    await browser.close();
});

Given('navigate to web {string}', async function (url) {
    await page.goto(url);
    await page.waitForLoadState();
    await expect(page).toHaveURL(url);
});

Given('click on New Builder Project', async function () {
    await expect(builderProjectPage.newBuilderProjectButton).toBeVisible();
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        builderProjectPage.newBuilderProject()
    ]);
    page = newPage;
    builderProjectPage =new BuilderProject(page);
    await expect(page).toHaveURL(/builder-list/);
});

Given('select Dream City', async function () {
    await expect(builderProjectPage.chooseDreamCity).toBeVisible();
    await builderProjectPage.selectDreamCity();
});

Given('select location {string}', async function (location) {
    await builderProjectPage.selectLocationTextField(location);
    await expect(builderProjectPage.locationTextField).toHaveValue(location);
});

Given('select possession {string}', async function (possession) {
    await expect(builderProjectPage.possession).toBeVisible();
    await builderProjectPage.selectPossession(possession);
});

Given('click on Seach', async function () {
    await expect(builderProjectPage.searchButton).toBeEnabled();
    await builderProjectPage.selectSearchButton();
});

Given('click on first property of new launches', async function () {
    await expect(builderProjectPage.newLaunchProperties).toBeVisible();
    await builderProjectPage.newLaunchPropertiesList();
});

Given('click on show interest', async function () {
    await expect(builderProjectPage.showInterestDiv).toBeVisible();
    await builderProjectPage.showInterest();
});

Given('click on Download Brochure', async function () {
    await expect(builderProjectPage.downloadBrochureDiv).toBeVisible();
    await builderProjectPage.downloadBrochure();
});

Given('click on Contant Builder', async function () {
    await expect(builderProjectPage.contactBuilderDiv).toBeVisible();
    await builderProjectPage.contactBuilder();
});

Given('click on first floor map', async function () {
    await expect(builderProjectPage.FloorPlan).toBeVisible();
    await builderProjectPage.firstFloorPlanOfList();
});

Given('click on cancel navigation', async function () {
    await expect(builderProjectPage.cancelButton).toBeVisible();
    await builderProjectPage.cancelNavigation();
});


Given('click on view all amenities', async function () {
    await expect(builderProjectPage.viewallAmenitiesButton).toBeVisible();
    await builderProjectPage.viewallAmenitiesSpan();
});


Given('click on view all about builder company', async function () {
    await expect(builderProjectPage.viewAboutProjectButton).toBeVisible();
    await builderProjectPage.viewAboutProjectSpan();
});


Given('click on view detailed comparison', async function () {
    await expect(builderProjectPage.viewDetailedComparison).toBeVisible();
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        builderProjectPage.viewDetailedComparisonDiv()
    ]);
    page = newPage;
    builderProjectPage =new BuilderProject(page);
    await expect(page).toHaveURL(/comparison/);
});


Given('click on one property to like', async function () {
    await expect(builderProjectPage.likeForComparisonSpan).toBeVisible();
    await builderProjectPage.likeForComparison();
});

Given('click on add property to compare', async function () {
    await expect(builderProjectPage.addForComparisonSpan).toBeVisible();
    await builderProjectPage.addForComparison();
});

Given('click on send detailed comparison report', async function () {
    await expect(builderProjectPage.sendConparisonReportButton).toBeEnabled();
    await builderProjectPage.sendConparisonReport();
});

Given('take Screenshot of the end page', async function () {
    await builderProjectPage.page.screenshot({
        path: `screenshots/comparison-${Date.now()}.png`
    });
});

Then('comparison report should be visible', async function () {
    await expect(page).toHaveURL(/comparison-report/);
});