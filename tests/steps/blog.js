const {Blog} = require('../pages/BlogPage');
const {Given,When,Then,BeforeAll,AfterAll,Before,After,setDefaultTimeout}=require('@cucumber/cucumber');
const {expect, chromium}=require("@playwright/test");
const fs = require('fs');
const path = require('path');

setDefaultTimeout(60 * 1000);

BeforeAll(async function(){
    global.browser=await chromium.launch({headless:false});
});

AfterAll(async function(){
    await global.browser.close();
}); 

Before(async function(){
    this.context=await global.browser.newContext();
    this.page=await this.context.newPage();
    this.blog=new Blog(this.page);
});

After(async function(scenario){
    const screenshotDir = path.join(__dirname, '..', 'screenshots');
    fs.mkdirSync(screenshotDir, { recursive: true });
    const scenarioName = scenario?.pickle?.name || 'blog_scenario';
    const safeName = scenarioName.replace(/[^a-zA-Z0-9-_]/g, '_').slice(0, 180);
    const screenshotPath = path.join(screenshotDir, `${safeName}-${Date.now()}.png`);
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    await this.page.close();
    await this.context.close();
}); 

Given('user opens the nobroker website', async function() {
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

