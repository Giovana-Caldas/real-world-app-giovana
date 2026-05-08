import { RttRounded } from '@mui/icons-material';
import userData from '../../../fixtures/users/userData.json'
import RegisterPage from '../../../pages/registerPage'

const registerPage = new RegisterPage()


describe('Registro de novo usuário com sucesso', () => {
  it('Deve registrar um novo usuário com informações válidas', () => {
    registerPage.acessRegisterPage()
    registerPage.fillFields(userData.users.validUser)
    registerPage.buttonRegister()
    registerPage.checkRegister()
    
  });

  describe('Tentar registrar um novo usuário com informações incompletas', () => {
  it('Deve exibir mensagens de erro ao tentar registrar um novo usuário sem preencher todas as informações obrigatórias', () => {
    registerPage.acessRegisterPage()
    registerPage.fillMissingFields(userData.users.missingUsername)
    registerPage.checkInvalidRegister()
  });
});
});
