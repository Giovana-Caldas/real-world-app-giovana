import BankAccount from "../../../pages/bankAccountPage";
import userData from "../../../fixtures/users/userData.json"
import LoginPage from "../../../pages/loginPage";
import PaymentPage from "../../../pages/payment/paymentPage";

const bankAccount = new BankAccount()
const loginPage = new LoginPage()
const paymentPage = new PaymentPage()


describe('Enviar dinheiro com saldo suficiente', () => {

    beforeEach(() => {
      loginPage.login(userData.users.validUser.username, userData.users.validUser.password)

      bankAccount.completeOnboardingIfVisible(userData.bankDetails.bankName, userData.bankDetails.routingNumber, userData.bankDetails.accountNumber)
    })

    it('Deve enviar dinheiro com sucesso', () => {
      paymentPage.sendMoney(userData.validTransaction.amountInput, userData.validTransaction.noteInput)
    
    })
})

describe('Enviar dinheiro com saldo insuficiente', () => {

  beforeEach(() => {
      loginPage.login(userData.users.validUser.username, userData.users.validUser.password)

      bankAccount.completeOnboardingIfVisible(userData.bankDetails.bankName, userData.bankDetails.routingNumber, userData.bankDetails.accountNumber)
    })

  it('Deve exibir mensagem de erro ao enviar dinheiro sem saldo suficiente/Deve exibir mensagem de erro ao tentar enviar dinhero sem preencher informações obrigatórias ', () => {
    paymentPage.faildSendMoney(userData.validTransaction.noteInput)
  });
});