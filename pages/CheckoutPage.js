const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);
        this.cartItem = '[data-qa="checkout-cartsummary-item"]';
        this.omnivaAddressInput = '[data-qa="checkout-shippingoptions-parcelselect"] .v-field__input input';
        this.parcelOption = '.v-overlay-container';
        this.submitShipping = '[data-qa="checkout-shippingdetails-continue"]';
        this.emailInput = '[data-qa="checkout-contactinformation-email"] .v-field__input';
        this.nameInput = '[data-qa="checkout-contactinformation-name"] .v-field__input';
        this.phoneNumberInput = '[data-qa="checkout-contactinformation-phone"] .vti__input.vti__phone';
        this.commentInput = '[data-qa="checkout-contactinformation-customfield"] .v-field__input';
        this.confirmShippingButton = '[data-qa="checkout-contactinformation-continue"]';
        this.confirmOrder = '[data-qa="checkout-paymentmethods-placeorder"]';
    }

    async hasItems() {
        await this.waitForLoad();

        try {
            const items = await this.page.locator(this.cartItem).count();
            return items > 0;
        } catch (e) {
            return false;
        }
    }

    async selectOmnivaAddress() {
        await this.click(this.omnivaAddressInput);

        const overlay = this.page.locator(this.parcelOption).first();
        await overlay.waitFor({ state: 'visible', timeout: 5000 });

        const option = overlay.locator('[role="option"], .v-list-item, button, [data-qa]').first();
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click();
    }

    async submitShippingOption() {
        await this.click(this.submitShipping);
    }

    async fillEmail(email) {
        await this.fillInput(this.emailInput, email);
    }

    async fillName(name) {
        await this.fillInput(this.nameInput, name);
    }

    async fillPhoneNumber(phoneNumber) {
        await this.fillInput(this.phoneNumberInput, phoneNumber);
    }

    async fillComment(comment) {
        await this.fillInput(this.commentInput, comment);
    }

    async confirmShipping() {
        await this.click(this.confirmShippingButton);
    }

    async fillShippingInfo(userData, notValidUserData) {
        await this.selectOmnivaAddress();
        await this.submitShippingOption();
        await this.waitForLoad();
        await this.fillEmail(notValidUserData.email);
        await this.fillName(notValidUserData.name);
        await this.fillPhoneNumber(notValidUserData.phoneNumber);
        await this.fillComment(notValidUserData.comment);
        await this.confirmShipping();
        await expect(this.page.getByText('Enter a valid email')).toBeVisible();
        await expect(this.page.getByText('Enter a full name')).toBeVisible();
        await expect(this.page.getByText('Enter a phone number')).toBeVisible();
        await expect(this.page.getByText('Do you have any special requests or dietary restrictions we should be aware of? (e.g., gluten-free, nut allergies) is required')).toBeVisible();
        await this.fillEmail(userData.email);
        await this.fillName(userData.name);
        await this.fillPhoneNumber(userData.phoneNumber);
        await this.fillComment(userData.comment);
        await this.confirmShipping();
    }

    async submitOrder() {
        await this.click(this.confirmOrder);
    }
}

module.exports = CheckoutPage;
