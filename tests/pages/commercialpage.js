

class CommercialPage {
    constructor(page){
        this.page = page;

        //LOCATORS
        this.cityDropdown = page.locator(`//div[@class="css-1hwfws3 nb-select__value-container nb-select__value-container--has-value"]`);

        this.searchBox = page.getByPlaceholder("Search upto 3 localities or landmarks");

        this.searchBtn = page.getByRole('button', { name: 'Search' });

        this.suggestion = page.locator('//div[@class="flex w-full p-2 whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer bg-white hover:bg-gray-200 justify-center"]').first();

        this.CommercialTab = page.locator(`(//div[text()="Commercial"])[1]`);

        this.propertyTypeFilter = page.getByText(/Property Type/i);

        this.sortByDropdown = page.getByText(/Sort By/i);

        this.firstPropertyLink = page.locator('a[href*="/property/"]').first();

        this.contactOwnerButton = page.getByRole('button', { name: /Contact Owner/i });

        this.propertyTypeFilter = page.locator("//div[text()='Property Type']")

        this.menu = page.locator('[class="flex py-0 px-1.5p border-l-1 border-l-solid border-l-header-grey items-center cursor-pointer"]')
    
        this.packersAndMoverstab = page.locator('//a[text()="Packers and Movers"]').first()

        this.paintingAndCleaningtab = page.locator('//a[text()="Painting & Cleaning"]');
    }

    async OpenApplication(){
        await this.page.goto('https://www.nobroker.in/', { waitUntil: 'domcontentloaded', timeout: 60000 })
    }

    async commercialTab(){
        await this.CommercialTab.click()
    }
    async citySelect(city){
        await this.cityDropdown.click()
        // Wait for dropdown options to appear
        // Click on the city option
       await this.page.locator(`//div[text()="${city}"]`).first().click();
    }
    async enterLocality(locality){
        // Clear and focus on search box
        await this.searchBox.click();
        await this.searchBox.clear();
        
        // Type slowly to trigger autocomplete
        await this.searchBox.type(locality, { delay: 150 });
        
        // Wait longer for suggestions to appear - try multiple selectors
        await this.page.waitForTimeout(2000);
        
        try {
            // Try to find any visible suggestion element
            const suggestionLocators = [
                '//div[@class="flex w-full p-2 whitespace-nowrap overflow-hidden text-ellipsis cursor-pointer bg-white hover:bg-gray-200 justify-center"]',
                '//div[@id="autocomplete-dropdown-container"]//div[@role="option"]',
                '//div[contains(@class, "cursor-pointer")]//div[contains(@class, "p-2")]'
            ];
            
            let found = false;
            for (const selector of suggestionLocators) {
                const element = this.page.locator(selector).first();
                if (await element.isVisible({ timeout: 3000 }).catch(() => false)) {
                    await element.click();
                    found = true;
                    break;
                }
            }
            
            if (!found) {
                // If no suggestions appear, try pressing ArrowDown and Enter
                console.log('No suggestions found, trying keyboard navigation');
                await this.page.keyboard.press('ArrowDown');
                await this.page.waitForTimeout(500);
                await this.page.keyboard.press('Enter');
            }
        } catch (e) {
            console.log('Error finding suggestions, falling back to keyboard:', e.message);
            await this.page.keyboard.press('ArrowDown');
            await this.page.waitForTimeout(500);
            await this.page.keyboard.press('Enter');
        }
        
        // Click search button
        await this.searchBtn.click();
        
        // Wait for results to load
        await this.page.waitForTimeout(3000);
    }
    

    async selectPackersAndMovers(){
        await this.menu.waitFor({ state: 'visible', timeout: 10000 });
        await this.menu.click({ timeout: 10000 })
        await this.page.waitForTimeout(1000);
        await this.packersAndMoverstab.click({ timeout: 10000 })
    }

    async selectPaintingAndCleaning(){

        await this.menu.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await this.menu.click();

        await this.paintingAndCleaningtab.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await this.paintingAndCleaningtab.click();
    }

}

module.exports = CommercialPage


// class CommercialPage {
//     constructor(page) {
//         this.page = page;

//         // Navigation
//         this.commercialTab = page.locator('(//div[text()="Commercial"])[1]');

//         // Location
//         this.cityDropdown = page.locator('//div[contains(@class,"nb-select") and .//span[contains(text(),"City")]]//div[contains(@class,"value-container")]').first();
//         this.searchBox = page.getByPlaceholder("Search upto 3 localities or landmarks");
//         this.searchBtn = page.getByRole('button', { name: 'Search' });

//         // Filters
//         this.propertyTypeFilter = page.locator('//div[text()="Property Type"]');
//         this.filterOption = (value) => page.locator(`//div[text()="${value}"]`);

//         // Sorting
//         this.sortDropdown = page.locator('//div[contains(text(),"Sort By")]');
//         this.sortOption = (value) => page.locator(`//div[contains(text(),"${value}")]`);

//         // Property
//         this.firstProperty = page.locator('a[href*="/property/"]').first();

//         // Actions
//         this.getOwnerBtn = page.getByRole('button', { name: /Owner Details|Contact Owner/i });
//         this.confirmBookingBtn = page.getByRole('button', { name: /Confirm Booking/i });

//         // Booking
//         this.bookingDialog = page.locator('//div[contains(@class,"modal")]');
//         this.confirmBtn = page.getByRole('button', { name: /Confirm/i });

//         // My Bookings
//         this.myBookings = page.getByText(/My Bookings/i);
//         this.bookingItem = page.locator('//div[contains(text(),"Confirmed")]');
//     }

//     async openApplication() {
//         await this.page.goto('https://www.nobroker.in/');
//     }

//     async goToCommercial() {
//         await this.commercialTab.click();
//     }

//     async selectCity(city) {
//         await this.cityDropdown.click();
//         await this.page.waitForTimeout(500);
//         // Use a more specific selector for the city option
//         const cityOption = this.page.locator(`//div[@class='nb-select__option']//div[text()="${city}"]`).first();
//         await cityOption.click();
//     }

//     async enterLocality(locality) {
//         await this.searchBox.fill(locality);
//         await this.page.waitForTimeout(1000);
//         await this.page.keyboard.press('ArrowDown');
//         await this.page.keyboard.press('Enter');
//     }

//     async clickSearch() {
//         await this.searchBtn.click();
//     }

//     async selectPropertyType(type) {
//         await this.propertyTypeFilter.click();
//         await this.filterOption(type).click();
//     }

//     async applySort(sortBy) {
//         await this.sortDropdown.click();
//         await this.sortOption(sortBy).click();
//     }

//     async selectFirstProperty() {
//         await this.firstProperty.click();
//     }

//     async clickGetOwnerDetails() {
//         await this.getOwnerBtn.click();
//     }

//     async clickConfirmBooking() {
//         await this.confirmBookingBtn.click();
//     }

//     async confirmBooking() {
//         await this.confirmBtn.click();
//     }

//     async goToMyBookings() {
//         await this.myBookings.click();
//     }
// }

// module.exports = CommercialPage;


