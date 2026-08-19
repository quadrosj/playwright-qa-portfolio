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

## Segurança

- Nenhuma credencial real versionada, `.env.example` documenta as variáveis esperadas
- Massa de dado sempre sintética, nunca dado real de usuário ou cliente
- Testes rodam contra ambiente de prática público ou staging isolado, nunca produção
