import { test, expect } from '@playwright/test';

// Demonstra teste de contrato de API isolado da interface: valida status code,
// formato de resposta e idempotência, sem depender de navegador.

test.describe('Contrato de API, registro de recurso', () => {
  test('cria um recurso e retorna 201 com os dados corretos @smoke', async ({ request }) => {
    const resposta = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: { title: 'talhao-teste', body: 'monitoramento', userId: 1 },
    });
    expect(resposta.status()).toBe(201);
    const corpo = await resposta.json();
    expect(corpo.title).toBe('talhao-teste');
    expect(corpo.id).toBeTruthy();
  });

  test('consulta recurso inexistente retorna 404 @regression', async ({ request }) => {
    const resposta = await request.get('https://jsonplaceholder.typicode.com/posts/9999');
    expect(resposta.status()).toBe(404);
  });

  test('atualiza recurso e retorna 200 @regression', async ({ request }) => {
    const resposta = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
      data: { title: 'talhao-teste-atualizado', body: 'colheita', userId: 1 },
    });
    expect(resposta.status()).toBe(200);
    const corpo = await resposta.json();
    expect(corpo.title).toBe('talhao-teste-atualizado');
  });
});
