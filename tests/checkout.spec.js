const { test, expect } = require('@playwright/test');
const BasePage = require('../pages/BasePage');
const HomePage = require('../pages/HomePage');
const ShopPage = require('../pages/ShopPage');
const CheckoutPage = require('../pages/CheckoutPage');
const { userData, notValidUserData } = require('../fixtures/data');

test.describe('Checkout Flow - E2E Tests', () => {
    let basePage;
    let homePage;
    let shopPage;
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        basePage = new BasePage(page)
        homePage = new HomePage(page);
        shopPage = new ShopPage(page);
        checkoutPage = new CheckoutPage(page);

        await homePage.navigate();
    });

    test('Should successfully complete purchase flow with valid data', async ({ page }) => {

        await homePage.goToShop();
        await expect(page).toHaveURL(/.*shop/i);

        await shopPage.addFirstProductToCart();
        await shopPage.goToCheckout();
        await expect(page).toHaveURL(/.*checkout/i);

        const hasItems = await checkoutPage.hasItems();
        expect(hasItems).toBeTruthy();

        await checkoutPage.fillShippingInfo(userData, notValidUserData);
        await checkoutPage.submitOrder();
        await basePage.waitForLoad();

        await expect(page.getByText('Thank you for your order')).toBeVisible();
        await expect(page.getByText('Your order has been received.')).toBeVisible();
    });
});
