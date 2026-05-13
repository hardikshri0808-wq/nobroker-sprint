const {ReceiptRent} = require('../pages/ReceiptRentPage')
const {Given,When,Then,setDefaultTimeout}=require('@cucumber/cucumber');
const {expect}=require("@playwright/test"); 
const rentReceiptData = require('../testdata/rentreceiptdata.json');

setDefaultTimeout(60 * 1000);

Given('user opens nobroker website', async function() {
    this.receiptrent=new ReceiptRent(this.page);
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

