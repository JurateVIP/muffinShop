class BasePage {
    constructor(page) {
        this.page = page;
    }

    async goto(path = '') {
        await this.page.goto(path);
    }

    async waitForLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    async waitForSelector(selector) {
        await this.page.waitForSelector(selector, { state: 'visible' });
    }

    async fillInput(selector, value) {
        await this.page.locator(selector).fill(value);
    }

    async click(selector) {
        await this.page.locator(selector).click();
    }
}

module.exports = BasePage;
