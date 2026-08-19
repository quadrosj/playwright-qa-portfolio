import { test } from '@playwright/test';

// Modelo estrutural: fluxo de registro de ocorrência em campo (ex.: monitoramento
// georreferenciado, upload de evidência com foto). Marcado como pendente até
// apontar para um sistema real, mas já documenta a intenção de cobertura,
// incluindo o caso de borda de rede instável no momento do envio.

test.describe('Registro de ocorrência em campo', () => {
  test.fixme('registra ocorrência com dados válidos @critical', async ({ page }) => {
    // 1. autenticar (reaproveitando storageState)
    // 2. navegar até a área/talhão de teste (via fixture de seed de dado)
    // 3. preencher tipo de ocorrência, nível, e anexar evidência (foto)
    // 4. validar confirmação na interface
    // 5. validar via API que o registro persistiu corretamente
  });

  test.fixme('mantém o registro em fila local quando a rede cai no momento do envio @critical', async () => {
    // Simular perda de rede (page.context().setOffline(true)) durante o envio,
    // validar que o dado fica retido localmente e reenvia automaticamente
    // quando a conexão volta. Este é o cenário de maior risco em produtos
    // de coleta de dados em campo com conectividade instável.
  });
});
