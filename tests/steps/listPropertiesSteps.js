const { Given, When, Then, BeforeAll, AfterAll, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect, chromium } = require("@playwright/test");
const { BuilderProject } = require('../pages/listPropertiesPages');

let browser, context, page;
let builderProjectPage;

const selectedBrowser = 'chromium';

BeforeAll(async () => {

    if (selectedBrowser === 'firefox') {

        browser = await firefox.launch({

            headless: false
        });

    }

    else if (selectedBrowser === 'webkit') {

        browser = await webkit.launch({

            headless: false
        });

    }

    else {

        browser = await chromium.launch({

            headless: false
        });
    }
});

Before(async () => {
    context = await browser.newContext({
        storageState: 'tests/auth/authData.json'
    });
    page = await context.newPage();
    builderProjectPage = new BuilderProject(page);
})

AfterAll(async () => {
    await page.close();
    await context.close();
    await browser.close();
})

Given('navigate to web {string}', async function (url) {
    await page.goto(url);
    await page.waitForLoadState();
})

Given('click on New Builder Project', async function () {
    const [newPage] = await Promise.all([context.waitForEvent('page'), builderProjectPage.newBuilderProject()])
    page = newPage;
    builderProjectPage = new BuilderProject(page);
})

Given('select Dream City', async function () {
    await builderProjectPage.selectDreamCity();
})

Given('select location {string}', async function (location) {
    await builderProjectPage.selectLocationTextField(location);
})

Given('select possession {string}', async function (possession) {
    await builderProjectPage.selectPossession(possession);
})

Given('click on Seach', async function () {
    await builderProjectPage.selectSearchButton();
})

Given('click on first property of new launches', async function () {
    await builderProjectPage.newLaunchPropertiesList();
})

Given('click on show interest', async function () {
    await builderProjectPage.showInterest();
})

Given('click on Download Brochure', async function () {
    await builderProjectPage.downloadBrochure();
})

Given('click on Contant Builder', async function () {
    await builderProjectPage.contactBuilder();
})

Given('click on first floor map', async function () {
    await builderProjectPage.firstFloorPlanOfList();
})

Given('click on cancel navigation', async function () {
    await builderProjectPage.cancelNavigation();
})

Given('click on view all amenities', async function () {
    await builderProjectPage.viewallAmenitiesSpan();
})

Given('click on view all about builder company', async function () {
    await builderProjectPage.viewAboutProjectSpan();
})

Given('click on view detailed comparison', async function () {
    const [newPage] = await Promise.all([context.waitForEvent('page')
        , builderProjectPage.viewDetailedComparisonDiv()])
    page = newPage;
    builderProjectPage = new BuilderProject(page);
})

Given('click on one property to like', async function () {
    await builderProjectPage.likeForComparison();
})

Given('click on add property to compare', async function () {
    await builderProjectPage.addForComparison();
})

Given('click on send detailed comparison report', async function () {
    await builderProjectPage.sendConparisonReport();
})

Given('take Screenshot of the end page', async function () {
    await builderProjectPage.page.screenshot({ path: 'screenshots/comparisonReport.png' });
})

Then('comparison report should be visible', async function () {
    await expect(builderProjectPage.page.url()).toContain('https://www.nobroker.in/comparison-report');
})
