/**
 * API Actions - App Actions Pattern
 * Centraliza operações de serviço para reuso em testes e comandos customizados.
 * Expanda conforme novos endpoints/módulos.
 */
export const createUser = (user) => {
  return cy.request('POST', `${Cypress.env('API_URL')}/users`, user);
};

export const resetDatabase = () => {
  return cy.request('POST', `${Cypress.env('API_URL')}/test/reset-db`);
};

// Adicione novas actions conforme novos endpoints/módulos
