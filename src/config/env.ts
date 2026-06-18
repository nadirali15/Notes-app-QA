import 'dotenv/config';

export const env = {
  uiBaseUrl: process.env.UI_BASE_URL ?? 'https://practice.expandtesting.com/notes/app/',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://practice.expandtesting.com/notes/api',
  testTimeoutMs: Number(process.env.TEST_TIMEOUT_MS ?? 60_000),
  expectTimeoutMs: Number(process.env.EXPECT_TIMEOUT_MS ?? 10_000),
  actionTimeoutMs: Number(process.env.ACTION_TIMEOUT_MS ?? 15_000),
};
