class CorporateEnquiryPage {

    constructor(page) {
        this.page = page;

        this.menuButton =  page.getByAltText('hamburger');

        this.corporateEnquiryOption = page.locator('//a[text()="Corporate Enquiry"]');

        this.knowMoreButton = page.locator('button.knowMoreBtn');

        this.nameField = page.locator('input[name="input_name"]');
        this.companyField = page.locator('input[name="input_Company"]');
        this.emailField = page.locator('input[name="input_email"]');
        this.phoneField = page.locator('input[name="Phone_number_name"]');
        this.cityDropdown = page.locator('//select[@id="CityId_popup"]');
        this.numberofemployees = page.locator('input[name="PopupNameOfNumberOFEmp"]');
        this.connectWithUsButton = page.locator('button.PopupBtn');

        
    }

    async openWebsite(url) {
        await this.page.goto(url);
    }

    async clickMenu() {
        await this.menuButton.click();
    }

    async clickCorporateEnquiry() {
        await this.corporateEnquiryOption.click();
    }

    async clickKnowMore() {
        await this.knowMoreButton.click();
    }

    async enterName(name) {
        await this.nameField.fill(name);
    }

    async enterCompanyName(company) {
        await this.companyField.fill(company);
    }

    async enterEmail(email) {
        await this.emailField.fill(email);
    }

    async enterPhoneNumber(phone) {
        await this.phoneField.fill(phone);
    }

    async selectCity(city) {
       await this.cityDropdown.selectOption({ label: city });
    }

    async enterNumberOfEmployees(employees){
        await this.numberofemployees.fill(employees)
    }

    async clickConnectWithUs() {
        await this.connectWithUsButton.click();
    }

}

module.exports = CorporateEnquiryPage;