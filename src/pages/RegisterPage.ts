import { expect, Page } from '@playwright/test';
import { TestUser } from '../utils/testData';

export class RegisterPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('register');
    await expect(this.page.getByRole('heading', { name: /register/i })).toBeVisible();
  }

  async register(user: TestUser) {
    await this.page.getByTestId('register-name').fill(user.name);
    await this.page.getByTestId('register-email').fill(user.email);
    await this.page.getByTestId('register-password').fill(user.password);
    await this.page.getByTestId('register-confirm-password').fill(user.password);
    await this.page.getByTestId('register-submit').click();
  }
}
