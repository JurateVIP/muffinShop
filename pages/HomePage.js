const BasePage = require('./BasePage');

class HomePage extends BasePage {
    constructor(page) {
        super(page);
    }

    async navigate() {
        await this.goto('/');
        await this.waitForLoad();
    }

    async goToShop() {
        await this.page.getByRole('link', { name: /shop/i }).first().click();
        await this.waitForLoad();
    }
}

module.exports = HomePage;
