import LoginPage from "../../pages/loginPage";
import userData from '../../fixtures/users/userData.json'

const loginPage = new LoginPage()

describe('Login com sucesso', () => {
    it('Deve fazer login com um usuário válido', () => {
        loginPage.acessLoginPage()
        loginPage.fillFields(userData.users.validUser.username, userData.users.validUser.password)
        loginPage.buttonLogin()
        loginPage.checkHomePage()
    })
})

describe('Tentar fazer login com credenciais inválidas', () => {
  it('Deve exibir uma mensagem de erro ao fazer login com credenciais inválidas', () => {
    loginPage.acessLoginPage()
    loginPage.fillFields(userData.login.invalidCredentials.username, userData.login.invalidCredentials.password)
    loginPage.buttonLogin()
    loginPage.checkAccessInvalid()

  });
});