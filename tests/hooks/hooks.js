const { Before, After, BeforeAll, AfterAll, setDefaultTimeout } = require('@cucumber/cucumber');
const { launchBrowser } = require('../utils/browserUtils');
const fs = require('fs');
const path = require('path');

setDefaultTimeout(30 * 1000);

const selectedBrowser = 'chromium';

let browser;

BeforeAll(async () => {
    browser = await launchBrowser(selectedBrowser);
});

Before(async function () {
    // Create new context for each scenario using the browser launched in BeforeAll
    const context = await browser.newContext({
        storageState: 'tests/auth/authData.json',
        recordVideo: { dir: 'test-results/videos' }
    });

    const page = await context.newPage();

    // Make browser, context and page available to all steps via 'this'
    this.browser = browser;
    this.context = context;
    this.page = page;

    // Handle all dialogs (alerts, confirmations, prompts)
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
        await this.page.screenshot({ path: screenshotPath });
        console.log(`Screenshot saved: ${screenshotPath}`);
    }

    // Save video path on failure
    if (scenario.result.status === 'FAILED' && this.context) {
        const videoPath = await this.context.video?.path();
        if (videoPath) {
            console.log(`Video saved: ${videoPath}`);
        }
    }

    // Close context after each scenario (but keep browser alive for next scenario)
    if (this.context) {
        await this.context.close();
    }
});

AfterAll(async () => {
    // Close browser after all scenarios are complete
    if (browser) {
        await browser.close();
    }
});
