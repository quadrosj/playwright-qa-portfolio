import { Page, Locator } from '@playwright/test';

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
}
