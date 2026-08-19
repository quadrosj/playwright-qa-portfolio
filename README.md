# Automação de testes com Playwright, arquitetura de referência

Projeto pessoal de estudo e portfólio, estruturando uma base de automação de testes E2E e API com Playwright, pensada para produtos com coleta de dados em campo (mobile-first, conectividade instável, sincronização offline/online).

Os testes de login e API rodam de verdade contra ambientes públicos de prática, servindo como prova de conceito funcional da arquitetura. Os testes de domínio (coleta de dados em campo, aplicações, sincronização) estão estruturados como modelo, marcados como pendentes até apontar para um sistema real.

## Por que essa estrutura

- Organização por domínio/funcionalidade, não por tipo de teste
- Page Object Model para isolar seletor de lógica de teste
- Fixture de autenticação reaproveitando sessão (`storageState`), sem logar de novo a cada teste
- Massa de dados isolada, criada e removida via API, nunca dependente de estado pré-existente
- Segredos fora do código, via variável de ambiente
- Tags de execução seletiva (`@smoke`, `@regression`, `@critical`)
- Matriz de rastreabilidade entre fluxo crítico e teste automatizado

## Estrutura

```
tests/
  e2e/
    auth/                  -> login, sessão expirada
    coleta-de-campo/       -> registro de ocorrência, upload de evidência
    aplicacoes/            -> registro de aplicação de insumo
    sincronizacao/         -> sincronização offline/online
  api/                     -> testes de contrato de API
  global.setup.ts          -> autenticação única, gera storageState
pages/                     -> Page Object Model
fixtures/                  -> fixtures customizados (auth, seed de dado)
utils/                     -> cliente de API, geradores de dado
docs/
  matriz-rastreabilidade.md
```

## Como rodar

```bash
npm install
npx playwright install
npx playwright test              # suíte completa
npx playwright test --grep "@smoke"   # só o essencial, gate de PR
```

## Padrões aplicados na suíte

- **`test.step`** estrutura cada fase do teste como uma árvore navegável no relatório HTML, uma falha aponta pra qual fase quebrou, não só pra um número de linha
- **`testInfo.attach`** anexa evidência (screenshot, JSON) no relatório, no lugar de `console.log`, que não aparece nele
- **`expect.soft`** coleta múltiplas falhas de validação de uma vez, com um `expect(test.info().errors).toHaveLength(0)` como trava final obrigatória
- **Helper "caixa fechada" (`box: true`)** agrupa passos internos de login usados só como pré-condição, uma falha aponta pra quem chamou o helper, não pra dentro dele
- **`.filter({ hasText })`** localiza registro por conteúdo, não por posição (`nth`), sobrevive a reordenação de lista/tabela
- **Análise de Valor Limite (ISTQB)**: testes nomeados explicitamente pela técnica usada, cobrindo o limite exato da partição válida de um recurso, não só "existe" e "não existe" de forma genérica
- **CI com cache de navegador e verificação de tipos antes do teste** (fail fast: erro de tipo custa segundos, não minutos)

## Segurança

- Nenhuma credencial real versionada, `.env.example` documenta as variáveis esperadas
- Massa de dado sempre sintética, nunca dado real de usuário ou cliente
- Testes rodam contra ambiente de prática público ou staging isolado, nunca produção
