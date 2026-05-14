const { chromium } = require('playwright');

(async () => {

    const browser = await chromium.launch({
        headless: false
    });

    const context = await browser.newContext();

    const page = await context.newPage();

    await page.goto('https://www.nobroker.in/');

    console.log('LOGIN MANUALLY');

    // Wait until profile section appears after login
    await page.waitForSelector(
        '//span[contains(@class,"text-header-text-color")]',
        {
            timeout: 120000
        }
    );

    console.log('LOGIN SUCCESS');

    // Wait extra time for cookies/localStorage sync
    await page.waitForTimeout(5000);

    await context.storageState({
        path: 'tests/auth/authData.json'
    });

    console.log('AUTH STATE SAVED');

    await browser.close();

})();