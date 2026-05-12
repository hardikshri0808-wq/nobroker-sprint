const { expect } = require('@playwright/test');

class HomecleaningPage {
    constructor(page){
        this.page = page
        this.HomeCleaningBTN = page.locator('//div[@class="rounded-xl flex flex-col items-center h-full py-1.4p px-2 "]/child::div[text()="Home Cleaning"]')
        this.fullhousecleaning = page.locator('//div[@class="gap-2.5 mb-5 w-1/3 flex flex-col items-center text-center relative "]').first()
        this.selectService = page.locator('//button[text()="Add"]')
        this.selectSlot = page.locator('//div[@class="relative rounded-8 flex items-center justify-center mb-1 cursor-pointer text-13 text-[#363636] "]').first()
        this.PayableAmount = page.locator('(//div[@id="checkoutGrandTotal"])[2]')
        this.cityHeader = page.locator('//span[@class="text-16 font-semibold  "]')
    }

    async clickHomeCleaningBTN(city = 'Greater Noida') {
        // Check if city selection is required
        const headerText = await this.cityHeader.textContent();
        if(headerText.includes('Select Your City')) {
            const cityOption = this.page.locator(`//div[@class="flex flex-col items-center w-2/6 gap-1 py-5 cursor-pointer"]/child::div[text()="${city}"]`).first();
            await cityOption.click();
        }

        // Click Home Cleaning button
        await this.HomeCleaningBTN.click();

        // Click full house cleaning option
        await this.fullhousecleaning.click();

        // Select service
        await this.selectService.first().click();
        await this.page.waitForTimeout(2000);
        
        // Select house size
        const addButtons = this.page.locator('//button[text()="Add"]');
        await addButtons.first().click();
        await this.page.waitForTimeout(3000);
        
        // First Proceed
        const proceedButtons = this.page.locator('//button[text()="Proceed"]');
        await proceedButtons.first().click();
        await this.page.waitForTimeout(2000);
        
        // Second Proceed
        await proceedButtons.first().click();
    }

    async ScheduleYourService(){
        // Wait for page to be ready
        await this.page.waitForLoadState('domcontentloaded');
        
        // Check if slots are fully booked
        try {
            const fullyBooked = this.page.getByText('Fully booked for the day');
            await fullyBooked.waitFor({ state: 'visible', timeout: 3000 }).catch(() => null);
            
            if (await fullyBooked.isVisible().catch(() => false)) {
                console.log('All slots are full');
                return null;
            }
        } catch (e) {
            // Message not found, continue
        }

        // Select slot
        await this.selectSlot.click();
        await this.page.waitForTimeout(2000);
        
        // Click Proceed button
        const proceedButton = this.page.locator('//button[text()="Proceed"]');
        await proceedButton.click();
        
        // Wait for page load and verify payable amount is displayed
        await this.page.waitForLoadState('domcontentloaded');
        
        const totalAmount = await this.PayableAmount.textContent();
        console.log(`Total Amount: ${totalAmount}`);
        
        return totalAmount;
    }

    async chooseLocation(area, houseNumber, address) {
        // Wait for page to load
        await this.page.waitForLoadState('domcontentloaded');
        
        // Fill location
        const locationInput = this.page.locator('//input[@class="location-search-input"]');
        await locationInput.fill(area);
        
        // Select from dropdown
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('Enter');
        await this.page.waitForTimeout(1000);
        
        // Check for Show Map button and click if present
        const showMapButton = this.page.locator('//span[@class="font-bold cursor-pointer text-secondary-color text-14"]');
        if (await showMapButton.isVisible().catch(() => false)) {
            const text = await showMapButton.textContent().catch(() => '');
            if (text.includes('Show Map')) {
                await showMapButton.click();
                await this.page.waitForTimeout(1000);
            }
        }
        
        // Click action button
        const actionBtn = this.page.locator('//div[@class="action-btn"]');
        await actionBtn.click();
        
        // Fill house details
        const houseNumberInput = this.page.locator('#houseNumber');
        const addressInput = this.page.locator('#address');
        
        await houseNumberInput.fill(houseNumber);
        await addressInput.fill(address);
        
        // Save address
        const saveAsBtn = this.page.locator('#saveAs').first();
        await saveAsBtn.click();
        await this.page.waitForTimeout(1000);
        
        const submitBtn = this.page.locator('#submit-address');
        await submitBtn.click();
        
        // Wait for page to load after submission
        await this.page.waitForLoadState('domcontentloaded');
    }
}
module.exports = HomecleaningPage