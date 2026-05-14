const { chromium, firefox, webkit } = require('playwright');

async function launchBrowser(browserName = 'chromium') {
    let browserType;
    switch (browserName.toLowerCase()) {
        case 'firefox':
            browserType = firefox;
            break;
        case 'webkit':
            browserType = webkit;
            break;
        case 'chromium':
        default:
            browserType = chromium;
            break;
    }
    return await browserType.launch({
        headless: false
    });
}

/**
 * Waits for the NoBroker busy-holder overlay(s) to disappear.
 * @param {import('playwright').Page} page
 * @param {number} timeout - ms to wait (default 20000)
 */
async function waitForOverlayGone(page, timeout = 20000) {
    await page.locator('.busy-holder').waitFor({ state: 'hidden', timeout }).catch(() => {});
    await page.locator('.busy-holder.backdrop').waitFor({ state: 'hidden', timeout }).catch(() => {});
}

module.exports = {
    launchBrowser,
    waitForOverlayGone
};