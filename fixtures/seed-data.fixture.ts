import { test as base, APIRequestContext, request } from '@playwright/test';

// Fixture de referência: cria massa de dado isolada via API antes do teste
// e garante limpeza depois, mesmo se o teste falhar. Adaptar a URL e o payload
// para o sistema real quando houver um ambiente de staging disponível.

type Fixtures = {
  registroDeTeste: { id: string; nome: string };
};

export const test = base.extend<Fixtures>({
  registroDeTeste: async ({}, use) => {
    const api: APIRequestContext = await request.newContext({
      baseURL: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
    });

    const criado = await api.post('/posts', {
      data: { title: `registro-teste-${Date.now()}`, body: 'teste-automatizado', userId: 1 },
    });
    const corpo = await criado.json();

    await use({ id: corpo.id, nome: corpo.title });

    await api.delete(`/posts/${corpo.id}`); // limpeza garantida
    await api.dispose();
  },
});
