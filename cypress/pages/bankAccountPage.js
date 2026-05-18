class BankAccount {
    selectorsList() {
        const selectors = {
            onboarding: '[data-test="user-onboarding-dialog-content"]',
            bankName: '[data-test="bankaccount-bankName-input"]',
            routingNumber: '[data-test="bankaccount-routingNumber-input"]',
            accountNumber: '[data-test="bankaccount-accountNumber-input"]',
            nextButton: '[data-test="user-onboarding-next"]',
            createAccountButton: '[data-test="bankaccount-submit"]',
            
        }

        return selectors
    }

    fillBankAccount(bankName, routingNumber, accountNumber) {
        cy.get(this.selectorsList().bankName).type(bankName)
        cy.get(this.selectorsList().routingNumber).type(routingNumber)
        cy.get(this.selectorsList().accountNumber).type(accountNumber)
    }

    createAccountButton() {
        cy.get(this.selectorsList().createAccountButton).click()
    }

    completeOnboardingIfVisible(bankName, routingNumber, accountNumber) {

        cy.get('[data-test="main"]').should('be.visible')
        cy.wait(2000)

        cy.get('body').then(($body) => {
            
            if($body.find(this.selectorsList().onboarding).length > 0) {
                cy.get(this.selectorsList().onboarding).should('be.visible')
                cy.get(this.selectorsList().nextButton).click()

                this.fillBankAccount(bankName, routingNumber, accountNumber)

                this.createAccountButton()
                cy.get(this.selectorsList().nextButton).click()
            }
        })
    }
}

export default BankAccount