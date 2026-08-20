Automação de Testes E2E com Cypress

Projeto acadêmico desenvolvido com foco em Quality Assurance (QA) e automação de testes de front-end utilizando Cypress.

Observação: A aplicação front-end utilizada neste projeto é uma aplicação existente, utilizada como ambiente para a prática e implementação das automações. O foco deste repositório está exclusivamente na criação, organização e execução dos testes automatizados.

🎯 Objetivo

Praticar e demonstrar conhecimentos em automação de testes End-to-End (E2E), aplicando boas práticas de organização e estruturação dos testes.

O projeto contempla:

Criação de cenários e casos de teste automatizados;
Automação de fluxos de usuário;
Validação de comportamentos esperados;
Utilização do Page Object Model (POM);
Organização e reutilização de código de teste.

🛠️ Tecnologias
Cypress
JavaScript
Node.js
Yarn
Page Object Model (POM)
Git e GitHub

🔎 Escopo da automação

O foco está nos testes de front-end, incluindo fluxos como:

🔐 Login
📝 Cadastro
💳 Pagamentos
💰 Transações
🖥️ Interações com a interface
✅ Validação de resultados esperados

📂 Estrutura
cypress/
├── fixtures/
├── pages/
├── support/
└── tests/
    ├── api/
    └── e2e/
        ├── auth/
        │   ├── login.spec.js
        │   └── register.spec.js
        │
        ├── payment/
        │   └── payment.spec.js
        │
        └── transactions/
            └── transactions.spec.js

e2e/ — testes End-to-End das funcionalidades da aplicação.

pages/ — Page Objects, centralizando elementos e ações das páginas.

fixtures/ — dados utilizados nos testes.

support/ — configurações e comandos de suporte do Cypress.

api/ — diretório reservado para futuros testes de API.

▶️ Como executar
1. Instalar as dependências
yarn install
2. Iniciar a aplicação
yarn dev
3. Abrir o Cypress

Em outro terminal:

npx cypress open

Selecione E2E Testing e escolha o navegador desejado.

Executar os testes pelo terminal
npx cypress run

📚 Finalidade acadêmica

Este projeto tem como finalidade o aprendizado e a prática em Quality Assurance, com foco em automação de testes utilizando Cypress.

A aplicação utilizada serve como ambiente de testes, enquanto o desenvolvimento deste repositório está direcionado à criação, organização e execução das automações.
