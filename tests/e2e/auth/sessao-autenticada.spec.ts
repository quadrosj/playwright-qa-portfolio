import { test, expect } from '@playwright/test';

test.describe('Sessão autenticada', () => {
  test('reaproveita sessão salva via storageState, sem logar novamente @smoke @critical', async ({ page }) => {
    // O projeto "chromium" já injeta o storageState gerado pelo global.setup.ts,
    // então este teste nunca chama a tela de login, só valida que a sessão
    // persistida dá acesso direto à área autenticada.
    await page.goto('/secure');
    await expect(page.getByRole('heading', { name: 'Secure Area' })).toBeVisible();
  });
});
