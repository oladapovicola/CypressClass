/// <reference types="cypress" />

describe('example to-do app', () => {
  beforeEach(() => {

    cy.visit('https://www.qavicola.com/cypress/login')
  })

  it.only('Verify the right username and password opens account', () => {
    //cy.get('#login-email').type('dapssyola@gmail.com')
    cy.get('[name="login-emails"]').type('apostolostv3@gmail.com')
    cy.get('#login-password').type('Olayinka1')
    cy.get('#login-submit').click()
    cy.contains('Log out')
  })


  it('Verify wrong combination of username and password', () => {
    
    cy.get('[name="login-emails"]').type('apostolostv2@gmail.com')
    cy.get('#login-password').type('Olayinka11')
    cy.get('#login-submit').click()
    cy.contains('Invalid email or password').should('be.visible')
  })

  it('Verify the Right email wrong password combination', () => {
    
    cy.get('[name="login-email"]').type('apostolostv3@gmail.com')
    cy.get('[name="login-password"]').type('Olayinka11')
    cy.get('#login-submit').click()
    cy.contains('Invalid email or password').should('be.visible')
    

})
})