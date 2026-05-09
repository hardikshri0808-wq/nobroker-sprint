const path = require("node:path");

class rentalAgreement {

    constructor(page) {

        this.page = page;

        this.rentalAgreementbutton = page.locator('//a[@aria-label="ra"]');

        this.selectYourPropertyCity = page.getByPlaceholder('Type city name');

        this.selectPropertyCityFromDropdownList = page.locator('//div[@class="shadow-md px-7"]/div');

        this.uploadYourDraftdiv = page.locator('//div[@class="relative grid grid-cols-2 gap-4 md:gap-5 md:grid-cols-3"]/div[1]');

        this.uploadDocumentInput = page.locator('input[type="file"]');

        this.cautionCancelclick = page.locator('//div[@class="absolute cursor-pointer opacity-70"]');

        this.cautionPopup = page.locator('//button[text()="Continue"]');

        this.overrideFewFieldsCheckbox = page.locator('#isManualEdit');

        this.rentAmount = page.locator('#rentAmount');

        this.refundableDepositAmount = page.locator('#deposit');

        this.selectStampPaperAmountDropdown = page.locator('(//input[@id="stampDuty"]/following-sibling::div)[2]/descendant::div[@tabindex="0"]').first();

        this.agreementDurationDropdown = page.locator('(//div[@class="flex gap-1p mr-1p w-70pe md:w-65pe"])[2]/div').first();

        this.rentIsExcludingMaintenanceRadio = page.locator('(//input[@name="rentwithMaintenance"])[2]').first();

        this.agreementStartDateTextFeild = page.locator('#date-input');

        this.nextMonthButton = page.locator('//button[text()="Next month"]');

        this.dateSelect = page.locator('//div[@role="listbox"]/div[2]/div[1]');

        this.IamRoleDropdown = page.locator('//div[text()="Owner"]');

        this.landlordName = page.getByPlaceholder('Enter Landlord name');

        this.landlordEmail = page.getByPlaceholder('Enter Landlord email');

        this.landlordPhone = page.getByPlaceholder('Enter Landlord phone');

        this.tenantName = page.getByPlaceholder('Enter Tenant name');

        this.tenantEmail = page.getByPlaceholder('Enter Tenant email');

        this.tenantPhone = page.getByPlaceholder('Enter Tenant phone');

        this.saveAndContinueButton = page.locator('//button[text()="Save and Continue"]');

        this.selectAgreementType = page.locator('//div[text()="Get Digital Copy on your device"]');

        this.confirmDetailsFilledCheckbox = page.getByRole('checkbox').first();

        this.addAddressButton = page.locator('//div[text()="EDIT ADDRESS"]');

        this.fullName = page.getByPlaceholder('Full Name');

        this.email = page.getByPlaceholder('Email');

        this.phone = page.locator('//label[@id="Phone"]/following-sibling::input');

        this.deliveryAddress = page.getByPlaceholder('Delivery Address');

        this.pinCode = page.getByPlaceholder('Pin Code');

        this.saveAddressButton = page.locator('//*[@id="modalContent"]/div[3]/div');

        this.editAddressButton = page.locator('')

        this.deliveryType = page.locator('//div[text()="Delivery Type"]/following-sibling::div/div/div').first();

        this.makePaymentButton = page.locator('//button[text()="Make payment"]');

        this.viewAllNetBanking = page.locator('//div[text()="View All"]');

        this.searchBank = page.getByPlaceholder('Search for bank');

        this.selectBank = page.locator('//div[@class="card-selection"]/div/input');

        this.continueButton = page.locator('//button[text()="Continue"]');

        this.finalMakePaymentButton = page.locator('//button[text()="Make Payment"]');
    }

    async launchUrl(url) {
        await this.page.goto(url);
    }

    async scrollToNoBrokerServices() {
        await this.rentalAgreementbutton.scrollIntoViewIfNeeded();
    }

    async rentalAgreementButtonClick() {
        await this.rentalAgreementbutton.click();
    }

    async clickOnUPloadDraftDiv() {
        await this.uploadYourDraftdiv.click();
    }

    async uploadDocument(filePath) {
        await this.uploadDocumentInput.setInputFiles(filePath);
    }

    async cautionCancelButton() {
        await this.cautionCancelclick.click();
    }

    async cautionConfirmButton() {
        await this.cautionPopup.click();
    }

    async enableOverrideFieldCheckbox() {
        await this.overrideFewFieldsCheckbox.check();
    }

    async fillRentAmount(amount) {
        await this.rentAmount.fill(amount);
    }

    async fillRefundableDepositAmount(amount) {
        await this.refundableDepositAmount.fill(amount);
    }

    async selectStampPaper(stampAmount) {

        await this.selectStampPaperAmountDropdown.click();
    }

    async selectAgreementDuration(duration) {

        await this.agreementDurationDropdown.click();
    }

    async selectDate(date) {
        await this.agreementStartDateTextFeild.click();
        await this.nextMonthButton.click();
        await this.dateSelect.click();
    }

    async selectIAmRole(role) {
        await this.IamRoleDropdown.click();
    }

    async addLandlordName(name) {
        await this.landlordName.fill(name);
    }

    async addLandlordEmail(email) {
        await this.landlordEmail.fill(email);
    }

    async addLandlordPhone(phone) {
        await this.landlordPhone.fill(phone);
    }

    async addTenantName(name) {
        await this.tenantName.fill(name);
    }

    async addTenantEmail(email) {
        await this.tenantEmail.fill(email);
    }

    async addTenantPhone(phone) {
        await this.tenantPhone.fill(phone);
    }

    async clickSaveAndContinueButton() {
        await this.saveAndContinueButton.click();
    }

    async clickSelectAgreementType() {
        await this.selectAgreementType.click();
    }

    async checkConfirmDetailsFilledCheckbox() {
        await this.confirmDetailsFilledCheckbox.check();
    }

    async selectAddAddressButton() {
        await this.addAddressButton.click();
    }

    async enterFullName(name) {
        await this.fullName.fill(name);
    }

    async enterEmail(email) {
        await this.email.fill(email);
    }

    async enterPhone(phone) {
        await this.phone.fill(phone);
    }

    async enterDeliveryAddress(address) {
        await this.deliveryAddress.fill(address);
    }

    async enterPinCode(pin) {
        await this.pinCode.fill(pin);
    }

    async clickSaveAddressButton() {
        await this.saveAddressButton.click();
    }

    async chooseDeliveryType() {
        await this.deliveryType.click();
    }

    async clickMakePayment() {
        await this.makePaymentButton.click();
    }

    async clickViewAllNetBanking() {
        await this.viewAllNetBanking.click();
    }

    async searchBankName(bank) {
        await this.searchBank.fill(bank);
    }

    async selectValidBank() {
        await this.selectBank.click();
    }

    async clickContinueButton() {
        await this.continueButton.click();
    }

    async clickFinalMakePayment() {
        await this.finalMakePaymentButton.click();
    }
}

module.exports = { rentalAgreement };