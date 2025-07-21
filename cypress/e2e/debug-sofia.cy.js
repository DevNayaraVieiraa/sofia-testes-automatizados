// cypress/e2e/debug-sofia.cy.js
describe('Debug SofIA - Identificar Elementos', () => {
  it('Deve identificar elementos de login', () => {
    cy.visit('https://dev-sofia.cloud.gpnet.com.br/')
    
    // Aguardar página carregar
    cy.wait(5000)
    
    // Tirar screenshot
    cy.screenshot('pagina-inicial')
    
    // Debugar elementos disponíveis
    cy.get('body').then($body => {
      console.log('Elementos input encontrados:')
      $body.find('input').each((index, el) => {
        console.log(`Input ${index}:`, {
          type: el.type,
          placeholder: el.placeholder,
          name: el.name,
          id: el.id,
          className: el.className
        })
      })
      
      console.log('Botões encontrados:')
      $body.find('button').each((index, el) => {
        console.log(`Button ${index}:`, {
          type: el.type,
          textContent: el.textContent,
          className: el.className,
          id: el.id
        })
      })
    })
    
    // Tentar diferentes seletores
    const emailSelectors = [
      'input[type="email"]',
      'input[placeholder*="email" i]',
      'input[placeholder*="E-mail"]',
      'input[name="email"]',
      'input[name="username"]',
      '#email',
      '#username',
      '.email-input',
      '.login-email'
    ]
    
    emailSelectors.forEach(selector => {
      cy.get('body').then($body => {
        const found = $body.find(selector)
        if (found.length > 0) {
          console.log(`✅ Seletor funcionou: ${selector}`)
          cy.log(`✅ Seletor funcionou: ${selector}`)
        } else {
          console.log(`❌ Seletor não encontrou: ${selector}`)
        }
      })
    })
  })
  
  it('Deve aguardar elementos aparecerem', () => {
    cy.visit('https://dev-sofia.cloud.gpnet.com.br/')
    
    // Aguardar diferentes tempos
    cy.wait(1000)
    cy.screenshot('1-segundo')
    
    cy.wait(2000)
    cy.screenshot('3-segundos')
    
    cy.wait(2000)
    cy.screenshot('5-segundos')
    
    // Verificar se elementos aparecem gradualmente
    cy.get('input', { timeout: 15000 }).should('have.length.greaterThan', 0)
    cy.screenshot('inputs-carregados')
  })
  
  it('Deve verificar se é SPA ou carregamento assíncrono', () => {
    cy.visit('https://dev-sofia.cloud.gpnet.com.br/')
    
    // Aguardar requisições de rede terminarem
    cy.intercept('GET', '**').as('allRequests')
    
    // Aguardar algumas requisições
    cy.wait('@allRequests', { timeout: 10000 })
    
    // Verificar DOM após carregamento
    cy.get('body').should('not.be.empty')
    cy.screenshot('apos-requisicoes')
    
    // Verificar se há elementos React/Vue
    cy.get('body').then($body => {
      const hasReact = $body.find('[data-reactroot]').length > 0 || 
                      $body.find('div[id="root"]').length > 0
      const hasVue = $body.find('[data-v-]').length > 0
      
      console.log('Framework detectado:', {
        react: hasReact,
        vue: hasVue,
        jquery: window.jQuery !== undefined
      })
    })
  })
})