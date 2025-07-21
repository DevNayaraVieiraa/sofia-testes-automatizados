// cypress/e2e/login-basico.cy.js
describe('SofIA - Testes Básicos', () => {
    beforeEach(() => {
        // Acessar página de login
        cy.visit('https://dev-sofia.cloud.gpnet.com.br/home.html')
    })

    it('Deve carregar a página inicial', () => {
        // Verificar se a página carregou
        cy.get('body').should('be.visible')
        
        // Verificar se tem algum elemento de login
        cy.get('input[type="email"], input[type="text"]').should('exist')
        
        // Aguardar 2 segundos para ver a página
        cy.wait(2000)
    })

    it('Deve ter campos de login', () => {
        // Verificar campos básicos de login
        cy.get('input').should('have.length.greaterThan', 0)
        
        // Capturar screenshot
        cy.screenshot('pagina-login')
    })
})