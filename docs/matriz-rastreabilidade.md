# Matriz de rastreabilidade

| ID | Fluxo | Prioridade | Teste automatizado | Status |
|---|---|---|---|---|
| RF-01 | Login com credenciais válidas | Alta | `tests/e2e/auth/login.spec.ts` | Cobrido |
| RF-02 | Login com credenciais inválidas | Alta | `tests/e2e/auth/login.spec.ts` | Cobrido |
| RF-03 | Reaproveitamento de sessão autenticada | Alta | `tests/e2e/auth/sessao-autenticada.spec.ts` | Cobrido |
| RF-04 | Logout | Média | `tests/e2e/auth/login.spec.ts` | Cobrido |
| RF-05 | Contrato de API, criação de recurso | Alta | `tests/api/registros.spec.ts` | Cobrido |
| RF-06 | Contrato de API, atualização de recurso | Média | `tests/api/registros.spec.ts` | Cobrido |
| RF-07 | Registro de ocorrência em campo | Alta | `tests/e2e/coleta-de-campo/registrar-ocorrencia.spec.ts` | Modelo, pendente de alvo real |
| RF-08 | Envio de evidência com rede instável | Alta | `tests/e2e/coleta-de-campo/registrar-ocorrencia.spec.ts` | Modelo, pendente de alvo real |
| RF-09 | Registro de aplicação de insumo | Alta | `tests/e2e/aplicacoes/registrar-aplicacao.spec.ts` | Modelo, pendente de alvo real |
| RF-10 | Bloqueio de valor fora do limite seguro | Alta | `tests/e2e/aplicacoes/registrar-aplicacao.spec.ts` | Modelo, pendente de alvo real |
| RF-11 | Indicador de pendência offline | Alta | `tests/e2e/sincronizacao/sync-offline-online.spec.ts` | Modelo, pendente de alvo real |
| RF-12 | Sincronização automática ao reconectar | Alta | `tests/e2e/sincronizacao/sync-offline-online.spec.ts` | Modelo, pendente de alvo real |

Revisar esta matriz a cada sprint. Todo fluxo crítico sem linha correspondente aqui é uma lacuna visível, não uma surpresa depois.
