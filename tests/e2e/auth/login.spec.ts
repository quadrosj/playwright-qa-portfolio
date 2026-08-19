import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test.describe('Autenticação', () => {
  test.use({ storageState: { cookies: [], origins: [] } }); // não reaproveita sessão, testa o login em si

  test('login com credenciais válidas @smoke @critical', async ({ page }) => {
    const login = new LoginPage(page);
    await login.abrir();
    await login.logar(process.env.TEST_USER ?? 'tomsmith', process.env.TEST_PASSWORD ?? 'SuperSecretPassword!');
    await expect(page).toHaveURL(/secure/);
    await expect(login.mensagemFlash).toContainText('You logged into a secure area');
  });

  test('login com senha inválida mostra mensagem de erro @regression', async ({ page }) => {
    const login = new LoginPage(page);
    await login.abrir();
    await login.logar(process.env.TEST_USER ?? 'tomsmith', 'senha-errada');
    await expect(login.mensagemFlash).toContainText('Your password is invalid');
  });

  test('login com usuário inexistente mostra mensagem de erro @regression', async ({ page }) => {
    const login = new LoginPage(page);
    await login.abrir();
    await login.logar('usuario-que-nao-existe', 'qualquer-coisa');
    await expect(login.mensagemFlash).toContainText('Your username is invalid');
  });

  test('logout encerra a sessão @regression', async ({ page }) => {
    // Login explícito nesse teste, em vez de reaproveitar storageState, porque
    // o ambiente de prática rotaciona o cookie de sessão a cada leitura, o que
    // invalidaria uma sessão persistida compartilhada entre testes.
    const login = new LoginPage(page);
    await login.abrir();
    await login.logar(process.env.TEST_USER ?? 'tomsmith', process.env.TEST_PASSWORD ?? 'SuperSecretPassword!');
    await expect(page).toHaveURL(/secure/);

    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page).toHaveURL(/login/);
    await expect(login.mensagemFlash).toContainText('You logged out of the secure area');
  });
});
