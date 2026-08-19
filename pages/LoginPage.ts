import { Page, Locator, test, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly campoUsuario: Locator;
  readonly campoSenha: Locator;
  readonly botaoEntrar: Locator;
  readonly mensagemFlash: Locator;

  constructor(page: Page) {
    this.page = page;
    this.campoUsuario = page.locator('#username');
    this.campoSenha = page.locator('#password');
    this.botaoEntrar = page.locator('button[type="submit"]');
    this.mensagemFlash = page.locator('.flash');
  }

  async abrir() {
    await this.page.goto('/login');
  }

  async logar(usuario: string, senha: string) {
    await this.campoUsuario.fill(usuario);
    await this.campoSenha.fill(senha);
    await this.botaoEntrar.click();
  }

  /**
   * Login "caixa fechada": todo o passo a passo interno fica agrupado e
   * colapsado no relatório (`box: true`), então uma falha aponta para quem
   * chamou este helper, não para dentro dele. Usado quando o login é só
   * pré-condição de um teste, não o que está sendo validado.
   */
  async logarComoPreCondicao(usuario: string, senha: string) {
    await test.step(
      `Login como pré-condição (${usuario})`,
      async () => {
        await this.abrir();
        await this.logar(usuario, senha);
        await expect(this.page).toHaveURL(/secure/);
      },
      { box: true },
    );
  }
}
