// Teste de serviço com mock/intercept
import { mockUserList, mockUserCreateError } from '../../mocks/userMock.js';

describe('API - Testes com mocks @api @mocked', () => {
  beforeEach(() => {
    mockUserList();
    mockUserCreateError();
  });

  it('Deve retornar lista de usuários mockada @api @mocked', () => {
    cy.request('GET', `${Cypress.env('API_URL')}/users`).as('getUsersReq');
    cy.wait('@getUsers').its('response.statusCode').should('eq', 200);
  });

  it('Deve simular erro ao criar usuário @api @mocked', () => {
    cy.request({
      method: 'POST',
      url: `${Cypress.env('API_URL')}/users`,
      body: { email: 'fail@mock.com', senha: '123' },
      failOnStatusCode: false
    }).as('createUserReq');
    cy.wait('@createUserError').its('response.statusCode').should('eq', 400);
  });
});
