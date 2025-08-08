describe('Cadastro', () => {

  const walker = {
    name: 'Fernando Papito',
    email: 'papito@walkdog.com',
    cpf: '00000014141',
    cep: '04534011',
    number: '1000',
    info: '15o Andar',
    document: 'mclovin.png'
  }


  it('deve poder cadastrar um novo walker', () => {
    cy.submitSignUpForm(walker)

    cy.get('#swal2-html-container')
      .should('be.visible')
      .and('have.text', 'Recebemos o seu cadastro e em breve retornaremos o contato.')

  })

  it('não deve cadastrar com email incorreto', () => {
    cy.submitSignUpForm({...walker, email: 'www.teste.com.br'})

    cy.get('.alert-error')
      .should('be.visible')
      .and('have.text', 'Informe um email válido')
  })

  it('não deve cadastrar quando o numero é igual a zero', () => {
    cy.submitSignUpForm({...walker, number: '0'})

    cy.get('.alert-error')
      .should('be.visible')
      .and('have.text', 'Informe um número maior que zero')

  })

})


