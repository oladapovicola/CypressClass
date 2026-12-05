class LoginPage {
    visit() {
        cy.visit('https://www.qavicola.com/cypress/login')
    }   
    fillEmail(email) {
        cy.get('[name="login-emails"]').type(email)
    }   
    fillPassword(password) {
        cy.get('#login-password').type(password)
    }
    submit() {
        cy.get('#login-submit').click()
    }
    Login(email, password) {
        this.visit()
        this.fillEmail(email)
        this.fillPassword(password)
        this.submit()
    }   
    }

    export default LoginPage    
