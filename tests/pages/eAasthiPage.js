//eAasthiPage.js
class EAasthiPage {

    constructor(page) {
        this.page = page;

        //e-Aasthi Button
        this.eAasthiButton = page.locator('//a[text()="e-AASTHI BBMP"]');
    }

    // opening website
    async openWebsite(url) {
        await this.page.goto(url, {waitUntil: 'domcontentloaded',timeout: 60000});
    }

    async clickEAasthi() {

        await this.eAasthiButton.waitFor({state: 'visible',timeout: 15000});

        // openinf new tab

        const [newPage] = await Promise.all([

            this.page.context().waitForEvent('page'),

            this.eAasthiButton.click()
        ]);

        await newPage.waitForLoadState('domcontentloaded');

        this.page = newPage;

        // form field

        this.nameField = this.page.locator('//input[@name="username"]');

        this.emailField = this.page.locator('//input[@name="useremail"]');

        this.phoneField = this.page.locator('//input[@name="input_phone_val"]');

        this.submitButton = this.page.locator('//button[text()="Submit"]');
    }

    async enterName(name) {
        await this.nameField.waitFor({state: 'visible',timeout: 15000});
        await this.nameField.fill(name);
    }

    async enterEmail(email) {
        await this.emailField.waitFor({state: 'visible',timeout: 15000});
        await this.emailField.fill(email);
    }

   async enterPhone(phone) {
    await this.phoneField.waitFor({state: 'visible',timeout: 15000});
    await this.page.waitForTimeout(1000);
    // Click to focus
    await this.phoneField.click();
    await this.page.waitForTimeout(500);
    // Use fill which is more reliable for custom inputs
    await this.phoneField.fill(phone);
    await this.page.waitForTimeout(1000);
}

    async clickSubmit() {
        await this.submitButton.waitFor({state: 'visible',timeout: 15000});
        // Scroll button into view
        await this.submitButton.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(200);
        // Click the button
        await this.submitButton.click({ force: true });
        await this.page.waitForTimeout(500);
    }

    async getValidationErrorForField(fieldName) {
        const fieldMap = {
            Name: 'username',
            Email: 'useremail'
        };

        const inputName = fieldMap[fieldName];
        if (!inputName) {
            throw new Error(`Validation error detection not implemented for field: ${fieldName}`);
        }

        const inputLocator = this.page.locator(`//input[@name="${inputName}"]`);
        await inputLocator.waitFor({ state: 'visible', timeout: 5000 });

        const errorLabel = this.page.locator('#M_error-msg');
        const isLabelVisible = await errorLabel.isVisible().catch(() => false);
        if (isLabelVisible) {
            const errorText = (await errorLabel.textContent())?.trim() || '';
            if (errorText && errorText.toLowerCase() !== 'undefined') {
                return errorLabel;
            }
        }

        const hasRedOutline = await inputLocator.evaluate(el => {
            const checkStyle = element => {
                if (!element) return false;
                const style = window.getComputedStyle(element);
                const borderColor = (style.borderColor || '').toLowerCase();
                const outlineColor = (style.outlineColor || '').toLowerCase();
                const boxShadow = (style.boxShadow || '').toLowerCase();
                return borderColor.includes('red') || outlineColor.includes('red') || boxShadow.includes('red');
            };

            if (checkStyle(el)) {
                return true;
            }

            let parent = el.parentElement;
            let depth = 0;
            while (parent && depth < 4) {
                if (checkStyle(parent)) {
                    return true;
                }
                parent = parent.parentElement;
                depth += 1;
            }
            return false;
        }).catch(() => false);

        if (hasRedOutline) {
            return inputLocator;
        }

        const wrapperHasRedOutline = await inputLocator.evaluateHandle(el => {
            const checkStyle = element => {
                if (!element) return false;
                const style = window.getComputedStyle(element);
                const borderColor = (style.borderColor || '').toLowerCase();
                const outlineColor = (style.outlineColor || '').toLowerCase();
                const boxShadow = (style.boxShadow || '').toLowerCase();
                return borderColor.includes('red') || outlineColor.includes('red') || boxShadow.includes('red');
            };

            let parent = el.parentElement;
            let depth = 0;
            while (parent && depth < 4) {
                if (checkStyle(parent)) {
                    return parent;
                }
                parent = parent.parentElement;
                depth += 1;
            }
            return null;
        }).catch(() => null);

        if (wrapperHasRedOutline) {
            return inputLocator;
        }

        const className = (await inputLocator.getAttribute('class')) || '';
        if (/error|invalid|is-invalid/i.test(className)) {
            return inputLocator;
        }

        const ariaInvalid = await inputLocator.getAttribute('aria-invalid');
        if (ariaInvalid === 'true') {
            return inputLocator;
        }

        throw new Error(`No validation error detected for field: ${fieldName}`);
    }

}

module.exports = EAasthiPage;

