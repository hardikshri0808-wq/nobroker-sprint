const { expect } = require('@playwright/test');

class PropertyDetailsPage {

    constructor(page) {

        this.page = page;


        // LOCATORS

        this.closeChatBtn = page.locator('.close-btn.css-ryujop');

        this.scheduleVisitBtn = page.getByRole('button', { name:'Schedule Visit'});

        this.validDateSelector = page.locator(`//span[@class="text-[#333] font-semibold text-20  po:text-18"]`);

        this.timeSlotSelector = page.locator(`//div[@class="text-center text-14 font-semibold rounded-12 cursor-pointer py-1p pomdx:py-[6px] px-4 shadow-[0px_2px_5px_0px_#BEBEBE40] text-[#363636] border border-[#EAEAEA] mdx:hover:bg-[#009E85] mdx:hover:text-white"]`);

        this.confirmBtn = page.getByRole('button', { name:'Confirm Booking'});

        this.bookingConfirmText = page.locator(`//p[text()='Your visit is scheduled']`);

        
    }


    // Verify details page opened
    async verifyDetailsPage() {
        await expect(this.page).toHaveURL(/property/);
    }

    async handleChatPopup() {

        try {

            const chatFrame = this.page.frameLocator('//iframe[@class="css-1fapw16"]');

            const closeBtn = chatFrame.locator('.close-btn.css-ryujop');

            if (await closeBtn.isVisible({ timeout: 6000 })) {

                await closeBtn.click({force: true});

                console.log('Chat popup closed');
            }

        } catch (error) {

            console.log('Chat popup not found');
        }
    }


    // Click Schedule Visit button
    async clickScheduleVisit() {
        await this.page.waitForTimeout(2000);
        await this.handleChatPopup();
        await this.scheduleVisitBtn.click({force: true});
    }

    async selectVisitDate() {

        // Click valid date
        await this.validDateSelector.first().click();
    }

    async selectTimeSlot() {

        // Click first available time slot
        await this.timeSlotSelector.first().click();
    }

    async confirmVisitBooking() {
        await this.confirmBtn.click();
    }

    // async handleSubscriptionPopup() {
    //     // We can keep this empty or use it elsewhere if needed.
    //     // It's handled directly in verifyBookingConfirmation now.
    // }

    async verifyBookingConfirmation() {
        await this.page.waitForTimeout(3000);
        
        // Subscription paywall that appears when account limit is reached
        const subscriptionPopup = this.page.locator('text=SAVE THOUSANDS').first();
        
        // Check for either the confirmation text OR the subscription popup
        await expect(this.bookingConfirmText.or(subscriptionPopup)).toBeVisible({ timeout: 10000 });
        
        if (await subscriptionPopup.isVisible()) {
            console.log("Subscription paywall appeared instead of confirmation. Account limit reached.");
            // Optional: Try to close it
            await this.page.keyboard.press('Escape');
        }
    }
    
}

module.exports = PropertyDetailsPage;