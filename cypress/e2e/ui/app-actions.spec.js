// Teste neutro usando App Actions Pattern
import { loginAction, navigateToDashboard } from '../../actions/uiActions.js';

describe('E2E - Fluxos neutros com App Actions @ui @e2e', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('Deve realizar login com dados sintéticos @ui @e2e', () => {
    loginAction('usuario@fake.com', 'senha123');
    cy.url().should('include', '/dashboard');
  });

  it('Deve navegar para dashboard após login @ui @e2e', () => {
    loginAction('usuario@fake.com', 'senha123');
    navigateToDashboard();
    cy.url().should('include', '/dashboard');
  });
});
