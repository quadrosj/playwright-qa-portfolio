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

// Análise de Valor Limite (Boundary Value Analysis, técnica ISTQB): o ambiente
// de prática tem exatamente 100 posts cadastrados (ids 1 a 100), então o
// limite real da partição válida é 100/101. Testar só "existe" e "não existe"
// de forma genérica deixaria esse limite exato descoberto.
test.describe('Contrato de API, limite de recurso (BVA)', () => {
  test('BVA: id 100, última posição da partição válida, retorna 200 @regression', async ({ request }) => {
    const resposta = await request.get('https://jsonplaceholder.typicode.com/posts/100');
    expect(resposta.status()).toBe(200);
  });

  test('BVA: id 101, primeira posição da partição inválida, retorna 404 @regression', async ({ request }) => {
    const resposta = await request.get('https://jsonplaceholder.typicode.com/posts/101');
    expect(resposta.status()).toBe(404);
  });

  test('BVA: id 1, primeira posição da partição válida, retorna 200 @regression', async ({ request }) => {
    const resposta = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(resposta.status()).toBe(200);
  });
});
