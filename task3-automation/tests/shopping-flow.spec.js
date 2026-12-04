const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { UI } = require('../utils/testData');

test.describe('Toolshop - shopping flow', () => {
  test('UI-01 login > search > add to cart > verify cart > logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    let productName;

    await test.step('Login with valid credentials', async () => {
      await loginPage.open();
      await loginPage.login(UI.email, UI.password);
      await expect(page).toHaveURL(/\/account/);
      await expect(loginPage.userMenu).toBeVisible();
    });

    await test.step('Search for a product', async () => {
      await homePage.open();
      await homePage.search(UI.searchTerm);
      await expect(homePage.resultNames.first()).toContainText(new RegExp(UI.searchTerm, 'i'));
    });

    await test.step('Open first result and add to cart', async () => {
      productName = await homePage.openFirstResult();
      await expect(productPage.title).toHaveText(productName);
      await productPage.addToCart();
      await expect(productPage.cartQuantity).toHaveText('1');
    });

    await test.step('Verify product is in the cart', async () => {
      await cartPage.open();
      await expect(cartPage.rowFor(productName)).toHaveCount(1);
    });

    await test.step('Logout', async () => {
      await cartPage.logout();
      await expect(cartPage.signInLink).toBeVisible();
      await expect(cartPage.userMenu).toBeHidden();
    });
  });

  test('UI-02 login fails for unknown user', async ({ page }) => {
    // A fake email is used so the shared demo account never gets locked by failed attempts
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('not.a.user@example.com', 'wrongPass1!');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});
