import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Selectores centralizados — si cambian en UI, solo tocas aquí
  private readonly nameInput    = this.page.locator('[data-qa="signup-name"]');
  private readonly emailInput = this.page.locator('[data-qa="signup-email"]');
  private readonly signupButton   = this.page.locator('[data-qa="signup-button"]');
  private readonly errorMessage  = this.page.locator('.signup-form p');
  readonly welcomeMessage = this.page.getByText('Logged in as');
  readonly authButton    = this.page.getByText('Signup / Login');

    constructor(page: Page) {
    super(page);
  }

  async goto() {
    await this.navigate('https://automationexercise.com/');
  }

  async expectWelcomeMessage() {
    await expect(this.welcomeMessage).toBeVisible();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async logout() {
    await this.page.getByText('Logout').click();
  }

  async expectLogoutMessage() {
    await expect(this.authButton).toBeVisible();
  }

  async clickAuthButton() {
    await this.authButton.click();
  }

  async register(name: string, email: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.signupButton.click();
  }

  async expectEmailExistingError(message: string) {
    await expect(this.errorMessage).toContainText(message);
  }

}