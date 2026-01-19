import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly placeOrderBtn: Locator;
  readonly nameInput: Locator;
  readonly countryInput: Locator;
  readonly cityInput: Locator;
  readonly cardInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly purchaseBtn: Locator;
  readonly successMessage: Locator;
  readonly successDetails: Locator;

  constructor(page: Page) {
    super(page);
    this.placeOrderBtn = page.getByRole('button', { name: 'Place Order' });
    this.nameInput = page.locator('#name');
    this.countryInput = page.locator('#country');
    this.cityInput = page.locator('#city');
    this.cardInput = page.locator('#card');
    this.monthInput = page.locator('#month');
    this.yearInput = page.locator('#year');
    
    this.purchaseBtn = page.getByRole('button', { name: 'Purchase' });
    this.successMessage = page.locator('.sweet-alert h2');
    this.successDetails = page.locator('.sweet-alert p.lead'); 
  }

  async goto() {
    await this.page.locator('#cartur').click();
  }

  async placeOrder(details: { name: string; country: string; city: string; card: string; month: string; year: string }) {
    await this.placeOrderBtn.click();
    await expect(this.nameInput).toBeVisible();

    await this.nameInput.fill(details.name);
    await this.countryInput.fill(details.country);
    await this.cityInput.fill(details.city);
    await this.cardInput.fill(details.card);
    await this.monthInput.fill(details.month);
    await this.yearInput.fill(details.year);

    await this.purchaseBtn.click();
  }

  async verifyPurchaseSuccess(expectedData: { name: string; card: string }) {

    await expect(this.successMessage).toHaveText('Thank you for your purchase!');
    const receiptText = await this.successDetails.textContent();

    expect(receiptText).toContain(`Name: ${expectedData.name}`);
    expect(receiptText).toContain(`Card Number: ${expectedData.card}`);    
    expect(receiptText).toMatch(/Id: \d+/);  
    expect(receiptText).toMatch(/Amount: \d+ USD/);

    await this.page.getByRole('button', { name: 'OK' }).click();
  }

  async verifyProductInCart(productName: string) {
    await expect(this.page.getByRole('cell', { name: productName })).toBeVisible();
  }

}