import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';

test.describe('Autenticação', () => {
  test.use({ storageState: { cookies: [], origins: [] } }); // não reaproveita sessão, testa o login em si

  test('login com credenciais válidas @smoke @critical', async ({ page }, testInfo) => {
    const login = new LoginPage(page);

    await test.step('Abrir tela de login e autenticar', async () => {
      await login.abrir();
      await login.logar(process.env.TEST_USER ?? 'tomsmith', process.env.TEST_PASSWORD ?? 'SuperSecretPassword!');
    });

    await test.step('Confirmar acesso à área segura', async () => {
      await expect(page).toHaveURL(/secure/);
      await expect(login.mensagemFlash).toContainText('You logged into a secure area');

      // Evidência anexada ao relatório HTML, não só um console.log perdido no output.
      await testInfo.attach('area-segura.png', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });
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

  test('valida todos os elementos estáticos do formulário de uma vez @regression', async ({ page }) => {
    // Asserções soft: coleta todas as falhas de uma vez em vez de parar na
    // primeira, útil pra validação de UI com múltiplos campos independentes.
    const login = new LoginPage(page);
    await login.abrir();

    await test.step('Verificar todos os elementos do formulário', async () => {
      await expect.soft(login.campoUsuario).toBeVisible();
      await expect.soft(login.campoSenha).toBeVisible();
      await expect.soft(login.botaoEntrar).toBeVisible();
      await expect.soft(page.getByRole('heading', { name: 'Login Page' })).toBeVisible();
    });

    // Gate obrigatório: se qualquer soft assertion falhou, o teste falha aqui.
    expect(test.info().errors).toHaveLength(0);
  });

  test('logout encerra a sessão @regression', async ({ page }) => {
    test.info().annotations.push({ type: 'suite', description: 'auth-regression' });

    // Login explícito nesse teste, em vez de reaproveitar storageState, porque
    // o ambiente de prática rotaciona o cookie de sessão a cada leitura, o que
    // invalidaria uma sessão persistida compartilhada entre testes.
    const login = new LoginPage(page);
    await login.logarComoPreCondicao(process.env.TEST_USER ?? 'tomsmith', process.env.TEST_PASSWORD ?? 'SuperSecretPassword!');

    await test.step('Fazer logout e confirmar retorno ao login', async () => {
      await page.getByRole('link', { name: 'Logout' }).click();
      await expect(page).toHaveURL(/login/);
      await expect(login.mensagemFlash).toContainText('You logged out of the secure area');
    });
  });
});
