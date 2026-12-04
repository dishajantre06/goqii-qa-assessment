const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.rows = page.locator('table tbody tr');
  }

  async open() {
    await this.cartLink.click();
  }

  rowFor(productName) {
    return this.rows.filter({ hasText: productName });
  }
}

module.exports = { CartPage };
