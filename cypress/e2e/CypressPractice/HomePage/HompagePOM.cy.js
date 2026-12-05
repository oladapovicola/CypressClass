///<reference types="cypress" />
import LoginPage from '../pages/Loginpages'

describe('Coffee Shop Login', () => {
  beforeEach(() => {
  cy.visit('https://www.qavicola.com/cypress/login')
   })

    it('Verify the right username and password opens account', () => {
    const loginPage = new LoginPage()
    loginPage.Login('apostolostv3@gmail.com', 'Olayinka1')
    cy.contains('Log out').should('be.visible')
    })

      it('Verify the right username and wrong password opens account', () => {
    const loginPage = new LoginPage()
    loginPage.Login('apostolostv3@gmail.com', 'WrongPassword123')
    cy.contains('Invalid email or password').should('be.visible')
    })
    })
    