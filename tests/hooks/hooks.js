const { Before, After, BeforeAll, AfterAll, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');
const fs = require('fs');
const path = require('path');

setDefaultTimeout(30 * 1000);

const selectedBrowser = 'chromium';

let browser;
let context;
let page;

BeforeAll(async () => {
    if (selectedBrowser === 'firefox') {
        browser = await firefox.launch({
            headless: false
        });
    }
    else if (selectedBrowser === 'webkit') {
        browser = await webkit.launch({
            headless: false
        });
    }
    else {
        browser = await chromium.launch({
            headless: false
        });
    }
});

Before(async function () {
    // Create new context for each scenario using the browser launched in BeforeAll
    context = await browser.newContext({
        storageState: 'tests/auth/authData.json',
        recordVideo: { dir: 'test-results/videos' }
    });

    page = await context.newPage();

    // Make page available to all steps
    this.browser = browser;
    this.context = context;
    this.page = page;

    //Handling All Dialogs(Alerts, Confirmations, Prompts)
    this.page.on('dialog', async dialog => {
        await dialog.dismiss();
    });
});

After(async function (scenario) {
    // Take screenshot on failure
    if (scenario.result.status === 'FAILED') {
        const screenshotDir = 'test-results/screenshots';
        if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
        }
        const screenshotPath = path.join(screenshotDir, `${scenario.pickle.name}.png`);
        await page.screenshot({ path: screenshotPath });
        console.log(`Screenshot saved: ${screenshotPath}`);
    }

    // Save video on failure
    if (scenario.result.status === 'FAILED' && context) {
        const videoPath = await context.video?.path();
        if (videoPath) {
            console.log(`Video saved: ${videoPath}`);
        }
    }

    // Close context after each scenario (but keep browser alive for next scenario)
    if (context) {
        await context.close();
    }
});

AfterAll(async () => {
    // Close browser after all scenarios are complete
    if (browser) {
        await browser.close();
    }
});
