const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.resultNames = page.locator('[data-test="product-name"]');
  }

  async open() {
    await this.goto('/');
  }

  async search(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  /** Opens the first search result and returns its name for later checks. */
  async openFirstResult() {
    const first = this.resultNames.first();
    await first.waitFor();
    const name = (await first.innerText()).trim();
    await first.click();
    return name;
  }
}

module.exports = { HomePage };
