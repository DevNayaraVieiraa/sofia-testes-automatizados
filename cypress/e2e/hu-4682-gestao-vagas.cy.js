// cypress/e2e/hu-4682-gestao-vagas.cy.js
describe('HU #4682 - Gestão de Vagas', () => {
    beforeEach(() => {
        cy.visit('/home.html')
        // Login se necessário
    })

    it('Deve criar nova vaga', () => {
        // Navegar para gestão de vagas
        cy.contains('Vagas').click()
        cy.contains('Nova Vaga').click()
        
        // Preencher dados da vaga
        cy.get('[data-cy="titulo-vaga"]').type('Desenvolvedor Frontend')
        cy.get('[data-cy="descricao-vaga"]').type('Vaga para desenvolvedor React')
        cy.get('[data-cy="salario-vaga"]').type('5000')
        cy.get('[data-cy="local-vaga"]').type('São Paulo')
        
        // Salvar vaga
        cy.get('[data-cy="salvar-vaga"]').click()
        
        // Verificar sucesso
        cy.contains('Vaga criada com sucesso').should('be.visible')
        
        // Screenshot
        cy.screenshot('vaga-criada')
    })

    it('Deve listar vagas existentes', () => {
        // Navegar para lista de vagas
        cy.contains('Vagas').click()
        
        // Verificar se lista carrega
        cy.get('[data-cy="lista-vagas"]').should('be.visible')
        
        // Verificar se tem pelo menos uma vaga
        cy.get('[data-cy="item-vaga"]').should('have.length.greaterThan', 0)
        
        // Screenshot
        cy.screenshot('lista-vagas')
    })
})