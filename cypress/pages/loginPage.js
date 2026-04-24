class LoginPage {
    selectorsList() {
        const selectors = {
            usernameField: '[data-test="signin-username"]',
            passwordField: '[data-test="signin-password"]',
            button: '[data-test="signin-submit"]',
            homePage: '[data-test="nav-public-tab"]',
            errorSignin: '[data-test="signin-error"]'

        }

        return selectors
    }

    acessLoginPage() {
        cy.visit('/signin')
    }

    fillFields(username, password) {
        cy.get(this.selectorsList().usernameField).type(username)
        cy.get(this.selectorsList().passwordField).type(password)
    }

    buttonLogin() {
        cy.get(this.selectorsList().button).click()
    }

    checkHomePage() {
        cy.get(this.selectorsList().homePage)
    }

    checkAccessInvalid() {
        cy.get(this.selectorsList().errorSignin)
    }

}

export default LoginPage