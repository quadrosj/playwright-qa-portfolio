import { test as setup, expect } from '@playwright/test';

const authFile = 'auth/user.json';

setup('autentica e salva sessão', async ({ page }) => {
  await page.goto('/login');
  await page.locator('#username').fill(process.env.TEST_USER ?? 'tomsmith');
  await page.locator('#password').fill(process.env.TEST_PASSWORD ?? 'SuperSecretPassword!');
  await page.locator('button[type="submit"]').click();
  await expect(page.locator('.flash.success')).toBeVisible();
  await page.context().storageState({ path: authFile });
});
