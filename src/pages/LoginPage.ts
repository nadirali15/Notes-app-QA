import { expect, Page } from '@playwright/test';
import { TestUser } from '../utils/testData';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('login');
    await expect(this.page.getByRole('heading', { name: /^login$/i })).toBeVisible();
  }

  async login(user: Pick<TestUser, 'email' | 'password'>) {
    await this.page.getByTestId('login-email').fill(user.email);
    await this.page.getByTestId('login-password').fill(user.password);
    await this.page.getByTestId('login-submit').click();
  }
}
