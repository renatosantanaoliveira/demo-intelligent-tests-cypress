// Exemplo de mock/intercept para API de usuários
export const mockUserList = () => {
  cy.intercept('GET', `${Cypress.env('API_URL')}/users`, {
    statusCode: 200,
    body: [{ id: 1, email: 'mock@teste.com' }],
  }).as('getUsers');
};

export const mockUserCreateError = () => {
  cy.intercept('POST', `${Cypress.env('API_URL')}/users`, {
    statusCode: 400,
    body: { error: 'Dados inválidos' },
  }).as('createUserError');
};
