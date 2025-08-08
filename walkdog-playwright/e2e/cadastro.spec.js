import { test, expect } from '@playwright/test'

import { signupPage } from '../support/pages/signup'

const walker = {
    name: 'Fernando Papito',
    email: 'papito@walkdog.com',
    cpf: '00000014141',
    cep: '04534011',
    number: '1000',
    info: '15o Andar',
    document: 'mclovin.png'
}

test('deve cadatrar com sucesso', async ({ page }) => {
    const signup = signupPage(page)

    await signup.open()
    await signup.submit(walker)

    const message = page.locator('#swal2-html-container')

    await expect(message)
        .toContainText('Recebemos o seu cadastro e em breve retornaremos o contato.')
})

test('não deve cadatrar com email incorreto', async ({ page }) => {
    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, email: 'www.teste.com.br' })
    await expect(signup.alertError()).toContainText('Informe um email válido');
})

test('não deve cadatrar com numero igual a zero', async ({ page }) => {
    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, number: '0' })
    await expect(signup.alertError()).toContainText('Informe um número maior que zero');
})

test('não deve cadatrar quando o nome não é informado', async ({ page }) => {
    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, name: '' })
    await expect(signup.alertError()).toContainText('Informe o seu nome completo');
})

test('não deve cadatrar quando o CEP não é informado', async ({ page }) => {
    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, cep: '' })
    await expect(signup.alertError()).toContainText('Informe o seu CEP');
})

test('não deve cadatrar quando o email não é informado', async ({ page }) => {
    const signup = signupPage(page)

    await signup.open()
    await signup.submit({ ...walker, email: '' })
    await expect(signup.alertError()).toContainText('Informe o seu melhor email');
})

