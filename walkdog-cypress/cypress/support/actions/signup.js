Cypress.Commands.add('submitSignUpForm', (walker) => {
  cy.visit('https://walkdog.vercel.app/signup')

  cy.get('h1')
    .should('be.visible')
    .and('have.text', 'Faça seu cadastro')

  cy.get('[placeholder="Nome completo"]')
    .type(walker.name)

  cy.get('[placeholder="E-mail"]')
    .type(walker.email)

  cy.get('[placeholder^="CPF"]')
    .type(walker.cpf)

  cy.get('[placeholder="CEP"]')
    .type(walker.cep)

  cy.get('[type=button][value="Buscar CEP"]').click()

  cy.get('[placeholder="Número"]')
    .type(walker.number)

  cy.get('[placeholder="Complemento"]')
    .type(walker.info)

  cy.contains('li', 'Cuidar')
    .click()

  cy.get('[type=file]')
    .selectFile(`cypress/fixtures/${walker.document}`, { force: true })

  cy.contains('button', 'Cadastrar').click()
})