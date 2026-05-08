import LoginPage from "../../../pages/loginPage";
import userData from '../../../fixtures/users/userData.json'

const loginPage = new LoginPage()

describe('Login com sucesso', () => {
    it('Deve fazer login com um usuário válido', () => {
        loginPage.login(userData.users.validUser.username, userData.users.validUser.password)
        loginPage.checkHomePage()
    })
})

describe('Tentar fazer login com credenciais inválidas', () => {
  it('Deve exibir uma mensagem de erro ao fazer login com credenciais inválidas', () => {
    loginPage.login(userData.login.invalidCredentials.username, userData.login.invalidCredentials.password)
    loginPage.checkAccessInvalid()

  });
});