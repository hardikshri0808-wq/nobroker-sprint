class HomePage {

    constructor(page) {

        this.page = page;

        //LOCATORS
        this.buyTab = page.locator(`(//div[text()="Buy"])[1]`);

        this.cityDropdown = page.locator(`//div[@class="css-1hwfws3 nb-select__value-container nb-select__value-container--has-value"]`);

        this.searchBox = page.getByPlaceholder("Search upto 3 localities or landmarks");

        this.searchBtn = page.getByRole('button', { name: 'Search' });

        this.locationSuggestion = page.locator(`//div[@id="autocomplete-dropdown-container"]//div[@role="option"]`).first();

        this.BHKFilter = page.getByText("BHK Type");

        //OPEN MENU LOCATOR
        this.menuLocator = page.getByText('Menu');

        //Open Post Your Property menu
        this.postYourPropertyButton = page.getByText('Post Your Property');

    }


    //METHODS
    //Open application
    async openApplication() {
        // Navigate to NoBroker website
        await this.page.goto("https://www.nobroker.in/");
        // await this.page.waitForLoadState();
    }


    // Click Buy tab
    async clickBuyTab() {
        // Clicking Buy option
        await this.buyTab.click();
    }


    // Select city
    async selectCity(city) {

        // Clicking city dropdown
        await this.cityDropdown.click();

        await this.page.locator(`//div[text()="${city}"]`).click();
    }


    // enter property location
    async enterLocation(location) {

        // Fill location textbox
        await this.searchBox.fill(location);

        // Wait for autosuggestion dropdown
        await this.locationSuggestion.waitFor();

        // Click first suggestion
        await this.locationSuggestion.click();
    }

    //Apply BHK filter
    async selectBHK(bhkType) {

        // Open BHK dropdown
        await this.BHKFilter.click();

        // Select required BHK dynamically
        await this.page.locator(`//span[text()='${bhkType}']`).click();
    }
    
    // Method to click search button
    async clickSearch() {

        // Click Search button
        await Promise.all([
            this.page.waitForLoadState('domcontentloaded'),
            this.searchBtn.click()
        ]);
    }

    async openMenu() {

        await this.menuLocator.click();
    }   

    async clickPostYourProperty() {
        await Promise.all([
            this.page.waitForURL(/list-your-property/, { timeout: 15000 }),
            this.postYourPropertyButton.first().click()
        ]);
        // Wait for the page to settle (busy overlay may appear briefly)
        await this.page.waitForLoadState('domcontentloaded');
    }   
    

    
}

module.exports = HomePage;