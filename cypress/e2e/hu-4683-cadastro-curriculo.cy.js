// cypress/e2e/hu-4683-cadastro-curriculo.cy.js
describe('HU #4683 - Cadastro de Currículo', () => {
    beforeEach(() => {
        cy.visit('/home.html')
        // Assumindo que precisa fazer login primeiro
        // cy.login('usuario@teste.com', 'senha123') // comando customizado
    })

    it('Deve permitir cadastro de novo currículo', () => {
        // Navegar para área de cadastro de currículo
        cy.contains('Currículo').click()
        cy.contains('Novo').click()
        
        // Preencher dados básicos
        cy.get('[data-cy="nome-candidato"]').type('João Silva Teste')
        cy.get('[data-cy="email-candidato"]').type('joao@teste.com')
        cy.get('[data-cy="telefone-candidato"]').type('(11) 99999-9999')
        
        // Preencher experiência
        cy.get('[data-cy="experiencia"]').type('Desenvolvedor com 5 anos de experiência')
        
        // Salvar currículo
        cy.get('[data-cy="salvar-curriculo"]').click()
        
        // Verificar sucesso
        cy.contains('Currículo salvo com sucesso').should('be.visible')
        
        // Screenshot
        cy.screenshot('curriculo-cadastrado')
    })

    it('Deve validar campos obrigatórios', () => {
        // Tentar salvar sem preencher campos
        cy.contains('Currículo').click()
        cy.contains('Novo').click()
        cy.get('[data-cy="salvar-curriculo"]').click()
        
        // Verificar mensagens de erro
        cy.contains('Campo obrigatório').should('be.visible')
        
        // Screenshot
        cy.screenshot('curriculo-validacao')
    })
})