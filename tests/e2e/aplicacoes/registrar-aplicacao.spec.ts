import { test } from '@playwright/test';

// Modelo estrutural: registro de aplicação de insumo (defensivo, fertilizante).
// Pendente até apontar para um sistema real.

test.describe('Registro de aplicação', () => {
  test.fixme('registra aplicação com quantidade dentro do limite esperado @critical', async () => {
    // validar happy path completo, com verificação de persistência via API
  });

  test.fixme('bloqueia registro com quantidade fora do limite de segurança @critical', async () => {
    // caso de borda de maior risco: valor de insumo fora do range seguro
    // precisa ser bloqueado ou sinalizado antes de salvar
  });
});
