describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  })
});

it('acessar o site do google', function() {
  cy.visit('www.google.com.br')
  cy.get('[name="q"]').type('pao de queijp{enter}');
  
});