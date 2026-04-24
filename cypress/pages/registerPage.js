class RegisterPage {
    selectorsList() {
        const selectors = {
            linkRegister: '[data-test="signup"]',
            firstNameField: '[data-test="signup-first-name"]',
            lastNameField: '[data-test="signup-last-name"]',
            username: '[data-test="signup-username"]',
            password: '[data-test="signup-password"]',
            confirmPassword: '[data-test="signup-confirmPassword"]',
            buttonRegister: '[data-test="signup-submit"]'
        }

        return selectors
    }

    acessRegisterPage() {
        cy.visit('/signin')
        cy.get(this.selectorsList().linkRegister).click()
    }

    fillFields(user) {
        cy.get(this.selectorsList().firstNameField).type(user.firstName)
        cy.get(this.selectorsList().lastNameField).type(user.lastName)
        cy.get(this.selectorsList().username).type(user.username)
        cy.get(this.selectorsList().password).type(user.password)
        cy.get(this.selectorsList().confirmPassword).type(user.confirmPassword)
    }

    fillMissingFields(user) {
        cy.get(this.selectorsList().firstNameField).type(user.firstName)
        cy.get(this.selectorsList().lastNameField).type(user.lastName)
        cy.get(this.selectorsList().username).click()
        cy.get(this.selectorsList().password).type(user.password)
        cy.get(this.selectorsList().confirmPassword).type(user.confirmPassword)
    }

    buttonRegister() {
        cy.get(this.selectorsList().buttonRegister).click()
    }

    checkRegister() {
        cy.url().should('include', '/signin')
        cy.get(this.selectorsList().linkRegister).should('be.visible')
    }

    checkInvalidRegister() {
        cy.get('[data-test="signup-username"]').parent().should('contain', 'is required')
    }   

}

export default RegisterPage