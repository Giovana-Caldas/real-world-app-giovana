class BankAccount {
    selectorsList() {
        const selectors = {
            checkOnboarding: '[data-test="user-onboarding-dialog-content"]',
            bankName: '[data-test="bankaccount-bankName-input"]',
            routingNumber: '[data-test="bankaccount-routingNumber-input"]',
            accountNumber: '[data-test="bankaccount-accountNumber-input"]',
            buttonNext: '[data-test="user-onboarding-next"]',
            buttonCreateAccount: '[data-test="bankaccount-submit"]',
            
        }

        return selectors
    }

    checkOnboardingVisible() {  
        cy.get(this.selectorsList().checkOnboarding).should('be.visible')
    }

    clickNext() {
        cy.get(this.selectorsList().buttonNext).click()
    }

    createAccount(bankName, routingNumber, accountNumber) {
        cy.get(this.selectorsList().bankName).type(bankName)
        cy.get(this.selectorsList().routingNumber).type(routingNumber)
        cy.get(this.selectorsList().accountNumber).type(accountNumber)
        cy.get(this.selectorsList().buttonCreateAccount).click()
        
    }

    accountCreated() {

    }
}

export default BankAccount