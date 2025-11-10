/**
 * UI Actions - App Actions Pattern
 * Centraliza fluxos de interface para reuso em testes e comandos customizados.
 * Expanda conforme novos módulos/produtos.
 */
export const login = (email, password) => {
  cy.visit('/login');
  cy.get('[data-testid="email"]').type(email);
  cy.get('[data-testid="password"]').type(password);
  cy.get('[data-testid="submit"]').click();
  cy.url().should('include', '/dashboard');
};

export const goToDashboard = () => {
  cy.get('[data-testid="dashboard-link"]').click();
};

// Adicione novas actions conforme novos fluxos/módulos
