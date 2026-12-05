/// <reference types="cypress" />

describe('example to-do app', () => {
  beforeEach(() => {

    cy.visit('https://www.qavicola.com/cypress/login')
  })

  it('Verify Order Placement', () => {
    //cy.get('#login-email').type('dapssyola@gmail.com')
    cy.get('[name="login-email"]').type('apostolostv3@gmail.com')
    cy.get('#login-password').type('Olayinka1')
    cy.get('#login-submit').click()
    cy.contains('Log out').should('be.visible')
    cy.get('[data-cy="coffee-americano"]').click()
    cy.get('[data-cy="size-large"]').click()
    cy.get('#order-quantity').click().type('{selectall}3')
     //cy.get('#order-quantity').type('3')
    cy.get('[name="order-address"]').type('123 Main St, Anytown, USA')
    cy.get('#order-submit').click()
    cy.contains('Order placed successfully').should('be.visible')   

  })




});

it('TestAuto', function() {
  cy.visit('www.qavicola.com/cypress')
  
  cy.get('#btn-login').click();
  cy.get('[name="login-email"]').click();
  cy.get('[name="login-email"]').type('dapssyola@gmail.co');
  cy.get('[name="login-password"]').type('Olayinka1');
  cy.get('[name="login-password"]').click();
  cy.get('[name="login-password"]').click();
  cy.get('[name="login-password"]').click();
  cy.get('[name="login-password"]').click();
  cy.get('[name="login-email"]').click();
});

it('APIwebTest', function() {
  cy.visit('www.qavicola.com/api')
  
  cy.get('#root input.w-full').click();
  cy.get('#root input.w-full').type('3');
  cy.get('#root div.space-y-3 button.bg-accent').click();
});