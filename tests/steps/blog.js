const {Blog} = require('../pages/BlogPage');
const {Given,When,Then,setDefaultTimeout}=require('@cucumber/cucumber');
const {expect}=require("@playwright/test");

setDefaultTimeout(60 * 1000); 

Given('user opens the nobroker website', async function() {
    this.blog=new Blog(this.page);
    await this.blog.loadhomepage();
});

When('user clicks on the menu button', async function() {
    await this.blog.menuClick();
});

When('user clicks on blog link', async function() {
    await this.blog.blogClick();
});

When('user clicks on subscribe to our blogs', async function() {
    await this.blog.subscribeBtnClick();
});

When('user enters email id {string}', async function(email) {
    await this.blog.emailInputFill(email);
});

When('user selects Real Estate category', async function() {
    await this.blog.selectOption1();
});

When('user selects Home Services category', async function() {
    await this.blog.selectOption2();
});

When('user selects NRI category', async function() {
    await this.blog.selectOption3();
});

When('user clicks on subscribe now button', async function() {
    await this.blog.submitBtnClick();
});

