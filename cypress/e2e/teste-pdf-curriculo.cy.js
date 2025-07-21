describe('HU #4684: Melhorias na exportação de currículo', () => {
  beforeEach(() => {
    // Aumentar timeout e aguardar a página carregar completamente
    cy.visit('https://dev-sofia.cloud.gpnet.com.br/', {
      timeout: 30000,
      failOnStatusCode: false
    })
    
    // Aguardar a página carregar completamente
    cy.wait(3000)
  })

  it('Deve fazer login e acessar a página de currículos', () => {
    // Verificar se a página carregou
    cy.get('body').should('be.visible')
    
    // Tentar diferentes seletores para o campo de email
    cy.get('input[type="email"]', { timeout: 10000 })
      .or('input[name="email"]')
      .or('input[placeholder*="email" i]')
      .or('input[placeholder*="E-mail"]')
      .or('#email')
      .or('.email-input')
      .type('nayara.vieira@gpnet.com.br')
    
    // Tentar diferentes seletores para o campo de senha
    cy.get('input[type="password"]', { timeout: 10000 })
      .or('input[name="password"]')
      .or('input[placeholder*="senha" i]')
      .or('input[placeholder*="Senha"]')
      .or('#password')
      .or('.password-input')
      .type('Ujvitaqe1!')
    
    // Clicar no botão de login
    cy.get('button[type="submit"]')
      .or('button:contains("Entrar")')
      .or('button:contains("Login")')
      .or('.login-button')
      .click()
    
    // Aguardar redirecionamento
    cy.url({ timeout: 15000 }).should('include', '/curriculos')
    cy.contains('h1', 'Banco de Currículos').should('be.visible')
  })

  it('Deve exportar currículo para PDF e validar melhorias', () => {
    // Fazer login primeiro
    cy.get('input[type="email"]', { timeout: 10000 })
      .or('input[placeholder*="email" i]')
      .type('nayara.vieira@gpnet.com.br')
    
    cy.get('input[type="password"]')
      .or('input[placeholder*="senha" i]')
      .type('Ujvitaqe1!')
    
    cy.get('button[type="submit"]')
      .or('button:contains("Entrar")')
      .click()
    
    // Aguardar carregar a página de currículos
    cy.url({ timeout: 15000 }).should('include', '/curriculos')
    
    // Procurar por currículos disponíveis
    cy.get('[data-testid="curriculum-item"]', { timeout: 10000 })
      .or('.curriculum-card')
      .or('.curriculum-row')
      .should('have.length.greaterThan', 0)
    
    // Clicar no botão de exportar PDF
    cy.get('button[aria-label="Exportar para PDF"]')
      .or('button:contains("PDF")')
      .or('[title*="PDF"]')
      .or('.pdf-export-button')
      .first()
      .click()
    
    // Aguardar o download ou modal de opções
    cy.wait(3000)
    
    // Verificar se apareceu modal de seleção de layout
    cy.get('body').then($body => {
      if ($body.find('[data-testid="layout-selector"]').length > 0) {
        // Se houver seletor de layout, escolher G&P ou Ontech
        cy.get('input[value="gp"]').or('input[value="ontech"]').first().check()
        cy.get('button:contains("Gerar PDF")').or('button:contains("Exportar")').click()
      }
    })
    
    // Aguardar processamento
    cy.wait(5000)
  })

  it('Deve validar critérios de aceitação no PDF gerado', () => {
    // Este teste seria para validar o PDF gerado
    // Como o Cypress não consegue ler PDFs diretamente, 
    // você precisaria usar uma lib como pdf-parse
    
    cy.task('downloadPdf').then((pdfContent) => {
      // Validar se o PDF contém as melhorias esperadas
      expect(pdfContent).to.include('São Paulo, SP, 35 anos')
      expect(pdfContent).to.include('www.ontech-rh.com.br')
    })
  })
})

// Comandos customizados para melhorar os testes
Cypress.Commands.add('loginToSofia', (email, password) => {
  cy.get('input[type="email"]', { timeout: 10000 })
    .or('input[placeholder*="email" i]')
    .type(email)
  
  cy.get('input[type="password"]')
    .or('input[placeholder*="senha" i]')
    .type(password)
  
  cy.get('button[type="submit"]')
    .or('button:contains("Entrar")')
    .click()
})

Cypress.Commands.add('or', { prevSubject: 'optional' }, (subject, selector) => {
  if (subject) {
    return cy.wrap(subject)
  }
  return cy.get(selector)
})