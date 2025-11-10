// ***********************************************
// Custom Cypress Commands
// Centraliza comandos para reuso em testes, utilizando App Actions Pattern.
// ***********************************************

import { login, goToDashboard } from '../actions/uiActions.js';
import { createUser, resetDatabase } from '../actions/apiActions.js';

/**
 * Realiza login via UI utilizando App Actions Pattern.
 * @param {string} email - Email do usuário
 * @param {string} password - Senha do usuário
 */
Cypress.Commands.add('login', (email, password) => {
  login(email, password);
});

/**
 * Navega para o dashboard via UI.
 */
Cypress.Commands.add('goToDashboard', () => {
  goToDashboard();
});

/**
 * Reseta o banco de dados via API.
 */
Cypress.Commands.add('resetDatabase', () => {
  resetDatabase();
});

/**
 * Cria usuário via API.
 * @param {object} user - Dados do usuário
 */
Cypress.Commands.add('createUser', (user) => {
  createUser(user);
});