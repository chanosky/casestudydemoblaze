import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { generateUserData } from '../../utils/data-factory';

test.describe('Critical Path: Checkout Flow', () => {
  let homePage: HomePage;
  let productPage: ProductPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    
    await page.goto('/');
  });

  test('User can purchase a product successfully', async () => {
    const targetProduct = 'Samsung galaxy s6';
    const userDetails = generateUserData();

    await test.step('Navigate to product and verify details', async () => {
      await homePage.selectProduct(targetProduct);
      
      await productPage.verifyProductDetails(targetProduct);
      
      await productPage.addToCart();
    });

    await test.step('Navigate to cart and verify items', async () => {
      await cartPage.goto();
      await cartPage.verifyProductInCart(targetProduct);
    });

    await test.step('Complete the purchase form', async () => {
      await cartPage.placeOrder(userDetails);
    });

    await test.step('Verify transaction receipt integrity', async () => {
      await cartPage.verifyPurchaseSuccess(userDetails);
    });
  });
});