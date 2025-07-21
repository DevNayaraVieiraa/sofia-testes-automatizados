// cypress/e2e/hu-4681-resumo-comportamental.cy.js
describe('HU #4681 - Resumo Comportamental', () => {
    beforeEach(() => {
        cy.visit('/home.html')
        // Login se necessário
    })

    it('Deve gerar resumo comportamental', () => {
        // Navegar para resumo comportamental
        cy.contains('Resumo Comportamental').click()
        
        // Selecionar candidato
        cy.get('[data-cy="select-candidato"]').select('João Silva Teste')
        
        // Gerar resumo
        cy.get('[data-cy="gerar-resumo"]').click()
        
        // Aguardar processamento
        cy.get('[data-cy="loading"]').should('not.exist')
        
        // Verificar se resumo foi gerado
        cy.get('[data-cy="resumo-resultado"]').should('be.visible')
        cy.get('[data-cy="resumo-resultado"]').should('contain.text', 'Perfil')
        
        // Screenshot
        cy.screenshot('resumo-comportamental')
    })

    it('Deve permitir download do resumo', () => {
        // Gerar resumo primeiro
        cy.contains('Resumo Comportamental').click()
        cy.get('[data-cy="select-candidato"]').select('João Silva Teste')
        cy.get('[data-cy="gerar-resumo"]').click()
        
        // Fazer download
        cy.get('[data-cy="download-resumo"]').click()
        
        // Verificar download iniciado
        cy.get('[data-cy="download-status"]').should('contain', 'Download iniciado')
    })
})