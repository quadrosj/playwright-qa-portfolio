import { APIRequestContext, request } from '@playwright/test';

export async function criarClienteApi(): Promise<APIRequestContext> {
  return request.newContext({
    baseURL: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    },
  });
}
