const BasePage = require('./BasePage');

class ShopPage extends BasePage {
    constructor(page) {
        super(page);
        this.productCard = '[data-qa="product-list-section-item-image"]';
        this.addToCartButton = '[data-qa="productsection-btn-addtobag"]';
        this.viewCheckoutButton = '[data-qa="shoppingcart-btn-checkout"]';
    }

    async navigate() {
        await this.goto('/shop');
        await this.waitForLoad();
    }

    async getProducts() {
        await this.page.waitForSelector(this.productCard, { state: 'visible', timeout: 10000 }).catch(() => { });
        return await this.page.locator(this.productCard).all();
    }

    async clickFirstProduct() {
        const products = await this.getProducts();
        if (products.length > 0) {
            await products[0].click();
            await this.waitForLoad();
        } else {
            throw new Error('No products found on the shop page');
        }
    }

    async addFirstProductToCart() {
        const products = await this.getProducts();

        if (products.length === 0) {
            throw new Error('No products are visible');
        }

        await products[0].click();
        await this.waitForLoad();
        await this.click(this.addToCartButton);

        await this.waitForLoad();
    }

    async goToCheckout() {
        await this.click(this.viewCheckoutButton);
        await this.waitForLoad();
    }
}

module.exports = ShopPage;
