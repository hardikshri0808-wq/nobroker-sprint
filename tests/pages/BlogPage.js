class Blog {

    constructor(page) { 
        this.page = page;
        this.menu = page.locator('[class="w-1.7p h-1.7p mr-0.6"]');
        this.blog = page.locator('#main-menu').getByText('Blog');
        this.subscribeBtn = page.getByRole('button', { name: 'Subscribe to our blogs'});
        this.emailInput = page.locator('[id="blog_input_email"]');
        this.option1 = page.locator('.categ_options', { hasText: 'Real Estate' });
        this.option2 = page.locator('.categ_options', { hasText: 'Home Services' });
        this.option3 = page.locator('.categ_options', { hasText: 'NRI' });
        this.submitBtn = page.locator('[id="submit-btn"]');

    }

    async loadhomepage() {
        await this.page.goto('https://www.nobroker.in/');
    }   
    
    async menuClick() {
        await this.menu.click();
    }

    async blogClick() {
        await this.blog.click();
    }
    async subscribeBtnClick() {
        await this.subscribeBtn.click();
    }

    async emailInputFill(email) {
        await this.emailInput.fill(email);
    }

    async selectOption1() {
        await this.option1.click();
    }   

    async selectOption2() {
        await this.option2.click();
    }   
    async selectOption3() {
        await this.option3.click();
    }   
    async submitBtnClick() {
        await this.submitBtn.click();
    }
}

module.exports = { Blog };