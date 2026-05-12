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

module.exports = {
    launchBrowser
};