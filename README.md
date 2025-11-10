# Framework Inteligente de Testes Cypress

Este projeto é um template neutro, modular e escalável para automação de testes E2E e de serviços (API) usando Cypress (v13+), App Actions Pattern, mocks/intercepts e boas práticas ISTQB/QAOps.

## Estrutura

- **cypress/e2e/ui/**: Testes E2E de interface
- **cypress/e2e/api/**: Testes de serviço/API
- **cypress/actions/**: App Actions Pattern (fluxos reutilizáveis)
- **cypress/mocks/**: Mocks e intercepts de APIs
- **cypress/support/commands.js**: Comandos customizados
- **cypress/fixtures/**: Dados sintéticos

## Scripts npm

- `npm run test:e2e` — Executa testes E2E (UI)
- `npm run test:api` — Executa testes de serviço (API)
- `npm run test:mocked` — Executa testes com mocks/intercepts
- `npm run lint` — Lint nos arquivos Cypress
- `npm run report` — Gera relatório Mochawesome

## Como rodar localmente

1. Instale dependências:
   ```sh
   npm ci
   ```
2. Configure variáveis de ambiente em `cypress.config.js` (ex: API_URL)
3. Execute os testes desejados:
   ```sh
   npm run test:e2e
   npm run test:api
   npm run test:mocked
   npm run report
   ```

## Expansão

- Adicione novos fluxos em `cypress/actions/`
- Crie novos mocks em `cypress/mocks/`
- Organize testes por camada e tipo
- Use comandos customizados para centralizar ações

## Boas práticas

- Use dados sintéticos (fixtures)
- Não dependa de URLs ou dados hardcoded
- Valide acessibilidade e usabilidade
- Separe testes por tipo e camada
- Adote App Actions Pattern para modularidade

---
Template revisado por especialista ISTQB e QAOps. Pronto para expansão conforme novos módulos/produtos.
