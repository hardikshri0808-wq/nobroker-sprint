class BuilderProject {
    constructor(page) {
        this.page = page;
        this.newBuilderProjectButton = page.locator('//a[text()="New Builder Project"]');
        this.chooseDreamCity = page.locator('//div[@tabindex="1"]');
        this.locationTextField = page.getByPlaceholder('Select Locality');
        this.possession = page.locator('//div[text()="Select Time"]');
        this.searchButton = page.locator('//button[text()="Search"]');
        this.cancelButton = page.locator('//*[@id="app"]/div/div/main/section/section[1]/div/div/aside/div/div[2]/img');
        this.newLaunchProperties = page.locator('(//div[@class="relative w-full h-64"])[1]');
        this.downloadBrochureDiv = page.locator('//div[text()="Download Brochure"]');
        this.showInterestDiv = page.locator('//div[@class="w-[40%] min-w-[132px] flex justify-center items-center"]');
        this.contactBuilderDiv = page.locator('//div[text()="Contact Builder"]');
        this.FloorPlan = page.locator('//*[@id="horizontal-slider-elements-container"]/div[1]/div/div/div[2]/div[1]');
        this.backNavigation = page.locator('//img[@class="custom-material-icon w-2.4p h-2.4p"]');
        this.viewallAmenitiesButton = page.locator('//button[@class="hidden tpu:flex items-center gap-1.5"]').first();
        this.viewAboutProjectButton = page.locator('(//button[@class="hidden tpu:flex items-center gap-1.5"])[2]');
        this.projectToCompare = page.locator('//div[@class="overflow-auto my-1p mx-0 py-0 px-1.5p max-h-30p"]/div[1]/div/span[@style="height: 24px; width: 24px;"]');
        this.viewDetailedComparison = page.locator('//div[text()="View Detailed Comparison"]');
        this.likeForComparisonSpan = page.locator('//span[@class="bg-white absolute right-95pe flex justify-center items-center cursor-pointer top-0.8p- rounded-full"]').first();
        this.addForComparisonSpan = page.locator('//div[text()="Shortlisted Projects"]/following-sibling::div/div/div/span[@class="bg-secondary-color absolute right-95pe flex justify-center items-center cursor-pointer top-0.8p- rounded-full"]').first();
        this.sendConparisonReportButton = page.locator('//button[@class="btn btn-default"]');
        this.scrollForFloorMap = page.locator('//*[@id="BuilderFloorPlan"]/div[1]/button[1]');
    }

    async newBuilderProject() {
        await this.newBuilderProjectButton.scrollIntoViewIfNeeded();
        await this.newBuilderProjectButton.click();
    }

    async selectDreamCity() {
        await this.chooseDreamCity.click();
    }

    async selectLocationTextField(location) {
        
        await this.locationTextField.fill(location);
    }

    async selectPossession() {
        await this.possession.click();
    }

    async selectSearchButton() {
        await this.searchButton.click();
    }

    async cancelNavigation() {
        await this.cancelButton.click();
    }

    async newLaunchPropertiesList() {
        await this.newLaunchProperties.click();
    }

    // async downloadBrochure() {
    //     await this.downloadBrochureDiv.click();
    // }

    async showInterest() {
        await this.showInterestDiv.click();
    }

    async contactBuilder() {
        await this.contactBuilderDiv.click();
    }

    async firstFloorPlanOfList() {
        await this.viewallAmenitiesButton.scrollIntoViewIfNeeded();
        await this.FloorPlan.click();
    }

    async backNavigationClick() {
        await this.backNavigation.click();
    }

    async viewallAmenitiesSpan() {
        await this.viewallAmenitiesButton.click();
    }

    // async viewAboutProjectSpan() {
    //     await this.viewAboutProjectButton.click();
    // }

    async viewDetailedComparisonDiv() {
        await this.viewDetailedComparison.scrollIntoViewIfNeeded();
        await this.viewDetailedComparison.click();
    }

    async likeForComparison() {
        await this.likeForComparisonSpan.click();
    }

    async addForComparison() {
        await this.addForComparisonSpan.click();
    }

    async sendConparisonReport() {
        await this.sendConparisonReportButton.click();
    }
}

module.exports = { BuilderProject }