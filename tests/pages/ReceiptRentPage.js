const { expect } = require('@playwright/test');
class ReceiptRent {

    constructor(page) {
        this.page = page;
        this.menu = page.locator('[class="w-1.7p h-1.7p mr-0.6"]');
        this.rentreceipt = page.locator('//div/a[text()="Rent Receipts"]');
        this.tenantname = page.getByPlaceholder("Tenant's Name");
        this.tenantphone = page.getByPlaceholder("Tenant's Phone");
        this.rent = page.locator('[id="rentrecipt-form-rent-nbInput"]');
        this.rentedpropertyaddress = page.locator('[id="rentrecipt-form-tenant_address-nbInput"]');
        this.receiptstartdate = page.locator('[id="rentrecipt-form-from_date-nbInput"]');
        this.selectstartdate = page.locator('[aria-label="day-7"]');
        this.email = page.locator('[id="rentrecipt-form-email-nbInput"]');
        this.ownername = page.locator('[id="rentrecipt-form-owner_name-nbInput"]');
        this.ownerphone = page.getByPlaceholder("Owner's Phone");
        this.ownerPAN = page.locator('[id="rentrecipt-form-owner_pan-nbInput"]');
        this.ownerAddress = page.locator('[id="rentrecipt-form-owner_address-nbInput"]');
        this.receiptenddate = page.locator('[id="rentrecipt-form-to_date-nbInput"]');
        this.selectenddate = page.locator('[aria-label="day-22"]');
        this.generateRent = page.getByRole('button', { name: 'Generate Rent Receipt Now' });
        this.downloadbutton = page.getByRole('button', { name: 'Download Rent Receipt' });
    }
    
    async loadhomepage() {
        await this.page.goto('https://www.nobroker.in/');
    }

    async menuClick() {
        await this.menu.click();
    }

    async rentreceiptClick() {
        await this.rentreceipt.click();
    }
    async tenantnameInput(tenantname) {
        // await this.tenantname.fill(tenantname);
           await expect(this.tenantname).toBeVisible();

            await expect(this.tenantname).toBeEditable();

            await this.tenantname.click();

            await this.tenantname.fill('');

            await this.tenantname.fill(tenantname);
    }

    async tenantphoneInput(tenantphone) {
        await this.tenantphone.fill(tenantphone);
    }

    async rentInput(rent) {
        await this.rent.fill(rent);
    }

    async rentedpropertyaddressInput(rentedpropertyaddress) {
        await this.rentedpropertyaddress.fill(rentedpropertyaddress);
    }

    async receiptstartdateInput(receiptstartdate) {
        await this.receiptstartdate.click();
        await this.selectstartdate.click();
    }

    async emailInput(email) {
        await this.email.fill(email);
    }

    async ownernameInput(ownername) {
        await this.ownername.fill(ownername);
    }

    async ownerphoneInput(ownerphone) {
        await this.ownerphone.fill(ownerphone);
    }

    async ownerPANInput(ownerPAN) {
        await this.ownerPAN.fill(ownerPAN);
    }

    async ownerAddressInput(ownerAddress) {
        await this.ownerAddress.fill(ownerAddress);
    }

    async receiptenddateInput(receiptenddate) {
        await this.receiptenddate.click();
        await this.selectenddate.click();
    }

    async generateRentClick() {
        // await this.generateRent.click();
            await expect(this.generateRent).toBeVisible();

            await expect(this.generateRent).toBeEnabled();

            await this.generateRent.scrollIntoViewIfNeeded();

            await this.generateRent.click();
    }     
    async downloadbuttonClick() {
        await this.downloadbutton.click();
    }
}

module.exports = {ReceiptRent};