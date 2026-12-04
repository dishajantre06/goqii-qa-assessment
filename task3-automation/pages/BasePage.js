/** Header and navigation elements shared by every page. */
class BasePage {
  constructor(page) {
    this.page = page;
    this.userMenu = page.locator('[data-test="nav-menu"]');
    this.signOutLink = page.locator('[data-test="nav-sign-out"]');
    this.signInLink = page.locator('[data-test="nav-sign-in"]');
    this.cartLink = page.locator('[data-test="nav-cart"]');
    this.cartQuantity = page.locator('[data-test="cart-quantity"]');
  }

  async goto(path = '/') {
    await this.page.goto(path);
  }

  async logout() {
    await this.userMenu.click();
    await this.signOutLink.click();
  }
}

module.exports = { BasePage };
