class PaymentPage {
    selectorsList() {
        const selectors = {
            newTransactionButton: '[data-test="nav-top-new-transaction"]',
            friendListItem: '[data-test="user-list-item-uBmeaz5pX"]',
            amountInput: '[data-test="transaction-create-amount-input"]',
            noteInput: '[data-test="transaction-create-description-input"]',
            paymentButton: '[data-test="transaction-create-submit-payment"]',
            alertPaymentSuccess: '[data-test="alert-bar-success"]'
        }

        return selectors
    }

    sendMoney(amountInput, noteInput) {
        cy.get(this.selectorsList().newTransactionButton).click()
        cy.get(this.selectorsList().friendListItem).click()
        cy.get(this.selectorsList().amountInput).type(amountInput)
        cy.get(this.selectorsList().noteInput).type(noteInput)
        cy.get(this.selectorsList().paymentButton).click()
        cy.get(this.selectorsList().alertPaymentSuccess).should('be.visible')
    }
    

}

export default PaymentPage