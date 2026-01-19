import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly productLinks: Locator;
  readonly categoryPhones: Locator;
  readonly categoryLaptops: Locator;
  readonly categoryMonitors: Locator;

  constructor(page: Page) {
    super(page);
    this.productLinks = page.locator('.card-title a');
    this.categoryPhones = page.getByRole('link', { name: 'Phones' });
    this.categoryLaptops = page.getByRole('link', { name: 'Laptops' });
    this.categoryMonitors = page.getByRole('link', { name: 'Monitors' });
  }

  async selectProduct(productName: string) {
    await this.page.getByRole('link', { name: productName }).click();
  }

  async filterByCategory(category: 'Phones' | 'Laptops' | 'Monitors') {
    const responsePromise = this.page.waitForResponse(resp => 
      resp.url().includes('bycat') && resp.status() === 200
    );

    if (category === 'Phones') await this.categoryPhones.click();
    if (category === 'Laptops') await this.categoryLaptops.click();
    if (category === 'Monitors') await this.categoryMonitors.click();

    await responsePromise;
  }

  async verifyProductVisible(productName: string) {
    await expect(this.page.getByRole('link', { name: productName })).toBeVisible();
  }

  async verifyProductHidden(productName: string) {
    await expect(this.page.getByRole('link', { name: productName })).toBeHidden();
  }
}