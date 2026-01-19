import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly addToCartBtn: Locator;
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly productDesc: Locator;

  constructor(page: Page) {
    super(page);
    this.addToCartBtn = page.getByRole('link', { name: 'Add to cart' });
    this.productTitle = page.locator('.name');
    this.productPrice = page.locator('.price-container');
    this.productDesc = page.locator('#more-information');
  }

  async verifyProductDetails(productName: string) {
    await expect(this.productTitle).toHaveText(productName);
    
    await expect(this.productPrice).toBeVisible();
    await expect(this.productPrice).toContainText('$');
    
    await expect(this.productDesc).toBeVisible();
    await expect(this.productDesc).not.toBeEmpty();
  }

  async addToCart() {
    this.handleAlert('Product added');
    await this.addToCartBtn.click();
  }
}