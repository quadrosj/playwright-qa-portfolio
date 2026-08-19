import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } }); // página pública, não precisa de sessão

// Demonstra locator resiliente com .filter(), em vez de seletor por índice
// (ex.: nth(2)), que quebra se a ordem das linhas mudar.

test.describe('Filtro de registros em tabela', () => {
  test('localiza a linha certa por texto, não por posição @smoke', async ({ page }) => {
    await page.goto('/tables');

    const linhas = page.locator('#table1 tbody tr');

    // Em vez de linhas.nth(1) (frágil, depende de ordem), filtra pelo
    // sobrenome, então continua funcionando mesmo se a tabela for reordenada.
    const linhaDoFrank = linhas.filter({ hasText: 'Bach' });

    await expect(linhaDoFrank).toHaveCount(1);
    await expect(linhaDoFrank).toContainText('fbach@yahoo.com');
  });

  test('filtra por coluna de e-mail com regex, sem diferenciar maiúsculas de minúsculas @regression', async ({ page }) => {
    await page.goto('/tables');

    const linhas = page.locator('#table1 tbody tr');
    const porDominio = linhas.filter({ hasText: /@yahoo\.com/i });

    await expect(porDominio).toHaveCount(1);
    await expect(porDominio).toContainText('Bach');
  });

  test('conta o total de linhas da tabela sem depender de snapshot manual @regression', async ({ page }) => {
    await page.goto('/tables');

    // toHaveCount reexecuta até estabilizar, diferente de comparar
    // (await linhas.count()) === 4 numa única leitura instantânea.
    await expect(page.locator('#table1 tbody tr')).toHaveCount(4);
  });
});
