import BankAccount from "../../../pages/bankAccountPage";
import userData from "../../../fixtures/users/userData.json"
import LoginPage from "../../../pages/loginPage";

const bankAccount = new BankAccount()
const loginPage = new LoginPage()

describe('Enviar dinheiro com saldo suficiente', () => {
    it.only('Deve enviar dinheiro com sucesso', () => {
        loginPage.login(userData.users.validUser.username, userData.users.validUser.password)
        bankAccount.checkOnboardingVisible()
        bankAccount.clickNext()
        bankAccount.createAccount(userData.bankDetails.bankName, userData.bankDetails.routingNumber, userData.bankDetails.accountNumber)
        bankAccount.clickNext()
    }),

    it('Deve enviar dinheiro com sucesso', () => {
        loginPage.login(userData.users.validUser.username, userData.users.validUser.password)
    })
})