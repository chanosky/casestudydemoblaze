import { Page } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  async handleAlert(expectedMessage: string) {
    this.page.once('dialog', async (dialog) => {
      if (dialog.message().includes(expectedMessage)) {
        await dialog.accept();
      } else {
        await dialog.dismiss();
        throw new Error(`Unexpected dialog message: ${dialog.message()}`);
      }
    });
  }

  async navigateHome() {
    await this.page.goto('/');
    await this.page.locator('#nava').click();
  }
}