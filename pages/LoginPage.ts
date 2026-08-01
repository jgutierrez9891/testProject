import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Selectores centralizados — si cambian en UI, solo tocas aquí
  private readonly emailInput    = this.page.locator('[data-qa="login-email"]');
  private readonly passwordInput = this.page.locator('[data-qa="login-password"]');
  private readonly loginButton   = this.page.locator('[data-qa="login-button"]');
  private readonly errorMessage  = this.page.locator('.login-form p');

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await this.navigate('https://automationexercise.com/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectError(message: string) {
    await expect(this.errorMessage).toContainText(message);
  }
}