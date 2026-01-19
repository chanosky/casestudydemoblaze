import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export class NavBar extends BasePage {
  readonly loginLink: Locator;
  readonly signupLink: Locator;
  readonly welcomeUser: Locator;
  readonly logoutLink: Locator;

  // Login Modal Elements
  readonly loginUsernameInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;

  // Signup Modal Elements
  readonly signUsernameInput: Locator;
  readonly signPasswordInput: Locator;
  readonly signupButton: Locator;

  constructor(page: Page) {
    super(page);
    this.loginLink = page.locator('#login2');
    this.signupLink = page.locator('#signin2');
    this.welcomeUser = page.locator('#nameofuser');
    this.logoutLink = page.locator('#logout2');

    this.loginUsernameInput = page.locator('#loginusername');
    this.loginPasswordInput = page.locator('#loginpassword');
    this.loginButton = page.getByRole('button', { name: 'Log in' });

    this.signUsernameInput = page.locator('#sign-username');
    this.signPasswordInput = page.locator('#sign-password');
    this.signupButton = page.getByRole('button', { name: 'Sign up' });
  }

  async signUp(user: string, pass: string) {
    await this.signupLink.click();
    await this.signUsernameInput.fill(user);
    await this.signPasswordInput.fill(pass);
    
    // Listen for the "Sign up successful" alert
    this.handleAlert('Sign up successful');
    await this.signupButton.click();
  }

  async login(user: string, pass: string) {
    await this.loginLink.click();
    await this.loginUsernameInput.fill(user);
    await this.loginPasswordInput.fill(pass);
    await this.loginButton.click();
    
    // Validate login success (Welcome message appears)
    await expect(this.welcomeUser).toContainText(`Welcome ${user}`);
  }

  async logout() {
    await this.logoutLink.click();
    await expect(this.loginLink).toBeVisible();
  }
}