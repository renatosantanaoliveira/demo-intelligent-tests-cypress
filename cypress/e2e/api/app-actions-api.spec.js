// Teste neutro de serviço usando App Actions Pattern
import { createUser, resetDatabase } from '../../actions/apiActions.js';

describe('API - Fluxos neutros com App Actions @api @servico', () => {
  beforeEach(() => {
    resetDatabase();
  });

  it('Deve criar usuário sintético @api @servico', () => {
    createUser({ email: 'novo@fake.com', senha: 'senha123' }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('id');
    });
  });
});
