# GitHub Copilot Instructions for demo-intelligent-tests-cypress

## Objetivo

Este arquivo orienta o uso do GitHub Copilot e assistentes automatizados para gerar, manter e melhorar testes automatizados E2E, UI e de serviços (API) com Cypress neste repositório.

## Contexto do projeto

- Projeto: demo-intelligent-tests-cypress
- Propósito: servir como template/demo para testes automatizados, integrando Cypress e Copilot para acelerar escrita e manutenção.
- Linguagem: JavaScript (ESM, import/export), com expansão futura para TypeScript e Cucumber.
- Ferramentas: Cypress (15+), Mocha, Node.js LTS, npm/yarn, GitHub Actions (CI).

## Estrutura de Camadas de Testes

1. **Testes de Interface (UI)**
   - Localização: `cypress/e2e/ui/`
   - Foco: validação de fluxos, elementos visuais, acessibilidade, usabilidade.
   - Práticas: usar seletores estáveis (`data-testid`, `data-cy`), asserts de acessibilidade (`alt`, `aria-*`), isolamento de testes, comandos customizados para login/setup.

2. **Testes de Serviço (API)**
   - Localização: `cypress/e2e/api/`
   - Foco: validação de endpoints, contratos, status, payloads, erros.
   - Práticas: uso de dados sintéticos (fixtures em `cypress/fixtures/`), asserts de schema, agnosticidade de URLs/endpoints (usar variáveis/configuração).

## Boas Práticas Gerais

- **Agnosticidade**: Escreva cenários de teste que possam ser adaptados para diferentes ambientes, URLs e dados.
- **Dados Sintéticos**: Utilize massa de dados fake/sintética em fixtures, evitando dependência de dados reais ou sensíveis.
- **ESM**: Utilize import/export padrão ESM em todos os arquivos JavaScript.
- **Isolamento**: Limpe o estado entre testes, evite dependências entre casos.
- **Comandos Customizados**: Centralize ações repetitivas em `cypress/support/commands.js`.
- **Configuração**: Use `cypress.config.js` para parametrizar URLs, variáveis de ambiente, e plugins.
- **Acessibilidade**: Sempre que possível, valide atributos de acessibilidade.
- **Estrutura**:
  - Testes em `cypress/e2e/`
  - Fixtures em `cypress/fixtures/`
  - Comandos customizados em `cypress/support/commands.js`
  - Configuração em `cypress.config.js` e `package.json`

## Boas Práticas de Taxonomia de Testes

- **Testes Funcionais**: Validam se funcionalidades específicas do sistema atendem aos requisitos, como login, cadastro, navegação e respostas de API.
- **Testes de Integração**: Garantem que diferentes módulos ou sistemas (ex: frontend e backend) funcionam corretamente juntos. Use mocks ou dados sintéticos para isolar dependências externas.
- **Testes de Regressão**: Devem ser automatizados para garantir que novas alterações não quebrem funcionalidades existentes. Mantenha uma suíte de testes abrangente e atualizada.
- **Testes de Aceitação**: Simulam o uso real do sistema por usuários finais, validando fluxos completos e critérios de aceite. Utilize descrições claras e cenários baseados em histórias de usuário.
- **Testes Negativos**: Inclua cenários que validam o comportamento do sistema diante de dados inválidos, ações inesperadas ou erros, garantindo robustez e segurança.
- **Testes Exploratórios**: Incentive a criação de casos que busquem comportamentos não previstos, aumentando a cobertura e identificando possíveis falhas.

> **Nota:** O Cypress não é indicado para testes não funcionais como desempenho, segurança ou carga. Para esses tipos, utilize ferramentas especializadas (ex: JMeter, Lighthouse, OWASP ZAP). No Cypress, recomenda-se apenas incluir asserts básicos de acessibilidade e usabilidade.

Adote sempre nomenclatura clara nos arquivos e casos de teste, facilitando identificação do objetivo e camada do teste. Separe os testes por tipo e camada na estrutura do projeto para melhor organização e manutenção.

## Estilo de Código

- JavaScript (ESM, import/export).
- ESLint: sem `var`, preferir `const`/`let`, indentação de 2 espaços, ponto e vírgula opcional.
- Testes pequenos, focados, com padrão arrange-act-assert.
- Descrições de testes claras em português.

## CI / GitHub Actions

- Workflow básico em `.github/workflows/ci.yml`:
  - Instala dependências
  - Executa testes Cypress em modo headless
  - Suporte a múltiplas versões de Node.js e ambientes

## Documentação

- README deve conter comandos para rodar localmente e na CI, instruções para configuração de ambiente e exemplos de execução.

## Versionamento e Compatibilidade

- Recomenda-se Node.js LTS atual.
- Cypress 15+ (ESM nativo, melhores práticas de arquitetura).
- Mocha como test runner padrão.

## Interação com o Desenvolvedor

- Pergunte quando informações forem ambíguas (rotas, seletores, dados, comportamento esperado).
- Sugira melhorias de seletores e acessibilidade quando necessário.

## Exemplos de Prompts para Copilot

- "Gerar um teste Cypress em JavaScript que verifica o fluxo de login com dados sintéticos usando fixture `users.json`."
- "Adicionar comando customizado `cy.login()` para login via UI e aguardar dashboard."
- "Criar workflow de GitHub Actions para executar `npm ci` e `npx cypress run` em Ubuntu."

## Como utilizar tags em testes Cypress

Para executar testes por tags, utilize o plugin [cypress-grep](https://github.com/cypress-io/cypress-grep):
1. Instale com: `npm install --save-dev cypress-grep`
2. Adicione `require('cypress-grep')()` no topo do seu arquivo de suporte (`cypress/support/e2e.js` ou equivalente).
3. Adicione tags diretamente na descrição do teste, por exemplo:
   `it('Deve fazer login com usuário válido @ui @funcional @login', () => { ... })`
4. Execute por tag: `npx cypress run --env grepTags=@login`

## Exemplos de Código

### Exemplo de Testes Funcionais (UI)
```javascript
// cypress/e2e/ui/login.spec.js
import users from '../../fixtures/users.json';

describe('Funcionalidade de Login @ui @funcional @login', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('Deve fazer login com usuário válido @ui @funcional @login', () => {
    const user = users.valido;
    cy.get('[data-testid="email"]').type(user.email);
    cy.get('[data-testid="password"]').type(user.senha);
    cy.get('[data-testid="submit"]').click();
    cy.url().should('include', '/dashboard');
    cy.get('[data-testid="welcome"]').should('contain', 'Bem vindo');
  });

  it('Não deve logar com usuário inválido @ui @funcional @login @negativo', () => {
    const user = users.invalido;
    cy.get('[data-testid="email"]').type(user.email);
    cy.get('[data-testid="password"]').type(user.senha);
    cy.get('[data-testid="submit"]').click();
    cy.url().should('include', '/login');
    cy.get('[data-testid="error-message"]').should('be.visible').and('contain', 'Credenciais inválidas');
  });

  it('Deve validar acessibilidade dos campos de login @ui @funcional @login @acessibilidade', () => {
    cy.get('[data-testid="email"]').should('have.attr', 'aria-label');
    cy.get('[data-testid="password"]').should('have.attr', 'aria-label');
    cy.get('[data-testid="submit"]').should('have.attr', 'aria-label');
  });
});
```

### Exemplo de Testes de Integração (API)
```javascript
// cypress/e2e/api/user-api.spec.js
import userPayload from '../../fixtures/users.json';

describe('Integração - API de Usuários @api @integracao @usuarios', () => {
  it('Deve criar um usuário com dados válidos @api @integracao @usuarios', () => {
    cy.request({
      method: 'POST',
      url: `${Cypress.env('API_URL')}/users`,
      body: userPayload.valido,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('id');
      expect(response.body.email).to.eq(userPayload.valido.email);
    });
  });

  it('Não deve criar usuário com dados inválidos @api @integracao @usuarios @negativo', () => {
    cy.request({
      method: 'POST',
      url: `${Cypress.env('API_URL')}/users`,
      body: userPayload.invalido,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.be.oneOf([400, 422]);
      expect(response.body).to.have.property('error');
    });
  });

  it('Deve retornar erro ao buscar usuário inexistente @api @integracao @usuarios @negativo', () => {
    cy.request({
      method: 'GET',
      url: `${Cypress.env('API_URL')}/users/99999`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
      expect(response.body).to.have.property('error');
    });
  });
});
```

### Exemplo de Teste de Regressão
```javascript
// cypress/e2e/ui/regression.spec.js
import users from '../../fixtures/users.json';

describe('Regressão - Login e Navegação @ui @regressao @login @navegacao', () => {
  it('Deve garantir que login e acesso ao dashboard continuam funcionando após mudanças @ui @regressao @login @navegacao', () => {
    cy.login(users.valido.email, users.valido.senha);
    cy.url().should('include', '/dashboard');
    cy.get('[data-testid="welcome"]').should('contain', 'Bem vindo');
  });
});
```

### Exemplo de Teste de Aceitação
```javascript
// cypress/e2e/ui/acceptance.spec.js
import users from '../../fixtures/users.json';

describe('Aceitação - Fluxo completo do usuário @ui @aceitacao @fluxo-completo', () => {
  it('Usuário deve conseguir se cadastrar, logar e acessar área restrita @ui @aceitacao @fluxo-completo', () => {
    // Simulação de cadastro
    cy.visit('/register');
    cy.get('[data-testid="email"]').type('novo@teste.com');
    cy.get('[data-testid="password"]').type('senha123');
    cy.get('[data-testid="submit"]').click();
    cy.url().should('include', '/login');
    // Login
    cy.get('[data-testid="email"]').type('novo@teste.com');
    cy.get('[data-testid="password"]').type('senha123');
    cy.get('[data-testid="submit"]').click();
    cy.url().should('include', '/dashboard');
  });
});
```

### Exemplo de Teste Negativo
```javascript
// cypress/e2e/ui/negative.spec.js
import users from '../../fixtures/users.json';

describe('Negativo - Login com campos vazios @ui @negativo @login @validacao', () => {
  it('Não deve permitir login sem preencher email e senha @ui @negativo @login @validacao', () => {
    cy.visit('/login');
    cy.get('[data-testid="submit"]').click();
    cy.get('[data-testid="error-message"]').should('be.visible').and('contain', 'Preencha todos os campos');
  });
});
```

### Exemplo de Teste Exploratório
```javascript
// cypress/e2e/ui/exploratory.spec.js
import users from '../../fixtures/users.json';

describe('Exploratório - Comportamento inesperado @ui @exploratorio @seguranca', () => {
  it('Deve exibir mensagem de erro ao tentar acessar dashboard sem login @ui @exploratorio @seguranca', () => {
    cy.visit('/dashboard');
    cy.get('[data-testid="error-message"]').should('be.visible').and('contain', 'Acesso não autorizado');
  });
});
```

### Exemplos de Comandos Customizados
```javascript
// cypress/support/commands.js
Cypress.Commands.add('login', (email, senha) => {
  cy.visit('/login');
  cy.get('[data-testid="email"]').type(email);
  cy.get('[data-testid="password"]').type(senha);
  cy.get('[data-testid="submit"]').click();
  cy.url().should('include', '/dashboard');
});

Cypress.Commands.add('resetDatabase', () => {
  cy.request('POST', `${Cypress.env('API_URL')}/test/reset-db`);
});

Cypress.Commands.add('createUser', (user) => {
  cy.request('POST', `${Cypress.env('API_URL')}/users`, user);
});
```

### Exemplo de Tagueamento de Teste
```javascript
// cypress/e2e/ui/login.spec.js
// Exemplo usando tag para identificar o tipo de teste
// @regressao @login

describe('Regressão - Login', () => {
  it('[@regressao][@login] Deve garantir que login funciona após mudanças', () => {
    cy.login('usuario@teste.com', '123456');
    cy.url().should('include', '/dashboard');
  });
});

// cypress/e2e/api/user-api.spec.js
// @api @negativo

describe('API - Usuários', () => {
  it('[@api][@negativo] Não deve criar usuário com dados inválidos', () => {
    cy.createUser({ email: 'fake@teste.com', senha: 'errada' }).then((response) => {
      expect(response.status).to.be.oneOf([400, 422]);
    });
  });
});
```

### Exemplo de Fixture
```json
// cypress/fixtures/users.json
{
  "valido": {
    "email": "usuario@teste.com",
    "senha": "123456"
  },
  "invalido": {
    "email": "fake@teste.com",
    "senha": "errada"
  }
}
```

---

**Revisão ISTQB & Cypress Ambassador:**  
Este template segue boas práticas de separação de camadas, uso de dados sintéticos, agnosticidade de ambiente, ESM, e recomendações oficiais do Cypress 15+ e Mocha. Adote sempre abordagem modular, reutilizável e focada em qualidade, cobertura e manutenção dos testes. Expansão futura para TypeScript e Cucumber recomendada para cenários avançados.
