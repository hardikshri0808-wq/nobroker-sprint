const {ReceiptRent} = require('../pages/ReceiptRentPage')
const {Given,When,Then,BeforeAll,AfterAll,Before,After,setDefaultTimeout}=require('@cucumber/cucumber');
const {expect, chromium}=require("@playwright/test"); 
const rentReceiptData = require('../testdata/rentreceiptdata.json');
const fs = require('fs');
const path = require('path');

setDefaultTimeout(60 * 1000);

BeforeAll(async function(){
    global.browser=await chromium.launch({headless:false});
});

AfterAll(async function(){
    await global.browser.close();
});

Before(async function(){
    this.context=await global.browser.newContext({
         acceptDownloads: true
    });
    this.page=await this.context.newPage();
    this.receiptrent=new ReceiptRent(this.page);
});

After(async function(scenario){
    const screenshotDir = path.join(__dirname, '..', 'screenshots');
    fs.mkdirSync(screenshotDir, { recursive: true });
    const scenarioName = scenario?.pickle?.name || 'rent_receipt_scenario';
    const safeName = scenarioName.replace(/[^a-zA-Z0-9-_]/g, '_').slice(0, 180);
    const screenshotPath = path.join(screenshotDir, `${safeName}-${Date.now()}.png`);
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    await this.page.close();
    await this.context.close();
});

Given('user opens nobroker website', async function() {
    await this.receiptrent.loadhomepage();
});

When('user clicks on menu button', async function() {
    await this.receiptrent.menuClick();
});

When('user navigates to rent receipt section', async function() {
    await this.receiptrent.rentreceiptClick();
});


When('user fills rent receipt form', async function() {

    const data = rentReceiptData.rentReceiptData[0];

    await this.receiptrent.tenantnameInput(data.TenantName);

    await this.receiptrent.tenantphoneInput(data.TenantNumber);

    await this.receiptrent.rentInput(data.rent);

    await this.receiptrent.rentedpropertyaddressInput(
        data.rentedPropertyAddress
    );

    await this.receiptrent.receiptstartdateInput(
        data.receiptstartdate
    );

    await this.receiptrent.emailInput(data.email);

    await this.receiptrent.ownernameInput(data.ownername);

    await this.receiptrent.ownerphoneInput(data.ownerphone);

    await this.receiptrent.ownerPANInput(data.ownerpan);

    await this.receiptrent.ownerAddressInput(data.owneraddress);

    await this.receiptrent.receiptenddateInput(
        data.receiptenddate
    );
});

When('user clicks on generate receipt button', async function() {
    await this.receiptrent.generateRentClick();
});

Then('receipt should download successfully', async function() {
    await this.page.waitForTimeout(2000);
    await expect(this.receiptrent.downloadbutton).toBeVisible();
});  

