// cypress/support/commands.js

// Comando para login
Cypress.Commands.add('loginSofia', (email, password) => {
  const userEmail = email || Cypress.env('testEmail');
  const userPassword = password || Cypress.env('testPassword');
  
  cy.visit('/login');
  cy.get('[data-cy="email"]', { timeout: 10000 }).should('be.visible').type(userEmail);
  cy.get('[data-cy="senha"]').should('be.visible').type(userPassword);
  cy.get('[data-cy="btn-login"]').click();
  
  // Aguardar carregamento do dashboard
  cy.url().should('include', '/dashboard');
  cy.contains('Dashboard', { timeout: 15000 }).should('be.visible');
});

// Comando para navegação no menu
Cypress.Commands.add('navegarPara', (menu, submenu = null) => {
  cy.get(`[data-cy="menu-${menu}"]`).click();
  
  if (submenu) {
    cy.get(`[data-cy="${submenu}"]`).click();
  }
});

// Comando para aguardar elemento carregar
Cypress.Commands.add('aguardarElemento', (selector, timeout = 10000) => {
  cy.get(selector, { timeout }).should('be.visible');
});

// Comando para gerar PDF
Cypress.Commands.add('gerarPDF', (layout = 'gp') => {
  cy.get('[data-cy="btn-gerar-pdf"]').click();
  cy.get(`[data-cy="layout-${layout}"]`).click();
  cy.get('[data-cy="btn-confirmar-pdf"]').click();
  
  // Aguardar geração do PDF
  cy.get('[data-cy="pdf-preview"]', { timeout: 15000 }).should('be.visible');
});

// Comando para validar PDF
Cypress.Commands.add('validarPDF', () => {
  cy.get('[data-cy="pdf-preview"]').should('be.visible');
});

// Comando para selecionar currículo
Cypress.Commands.add('selecionarCurriculo', (indice = 0) => {
  cy.get('[data-cy="lista-curriculos"]').eq(indice).click();
});

// Comando para aguardar mensagem de sucesso
Cypress.Commands.add('aguardarSucesso', (mensagem = 'sucesso') => {
  cy.get('[data-cy="mensagem-sucesso"]', { timeout: 10000 })
    .should('be.visible')
    .and('contain.text', mensagem);
});

// Comando para aguardar mensagem de erro
Cypress.Commands.add('aguardarErro', (mensagem = 'erro') => {
  cy.get('[data-cy="mensagem-erro"]', { timeout: 10000 })
    .should('be.visible')
    .and('contain.text', mensagem);
});

// Comando para limpar e digitar
Cypress.Commands.add('limparEDigitar', { prevSubject: 'element' }, (subject, texto) => {
  cy.wrap(subject).clear().type(texto);
});

// Comando para verificar CSS
Cypress.Commands.add('verificarCSS', { prevSubject: 'element' }, (subject, propriedade, valor) => {
  cy.wrap(subject).should('have.css', propriedade, valor);
});

// Comando para aguardar carregamento
Cypress.Commands.add('aguardarCarregamento', () => {
  cy.get('[data-cy="loading"]').should('not.exist');
});

// Comando para capturar screenshot com nome customizado
Cypress.Commands.add('capturarTela', (nome) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  cy.screenshot(`${nome}-${timestamp}`);
});

// Comando para validar layout específico
Cypress.Commands.add('validarLayoutGP', () => {
  cy.get('[data-cy="pdf-preview"]').within(() => {
    // Verificar fonte maior para nome da empresa
    cy.get('.experiencia-profissional .nome-empresa')
      .should('have.css', 'font-size')
      .and('match', /1[6-9]px|[2-9]\d+px/);
    
    // Verificar formato cidade, UF, idade
    cy.get('.dados-candidato')
      .should('match', /[A-Za-z\s]+,\s[A-Z]{2},\s\d+\sanos/);
  });
});

Cypress.Commands.add('validarLayoutOntech', () => {
  cy.get('[data-cy="pdf-preview"]').within(() => {
    // Verificar fonte maior para nome da empresa
    cy.get('.experiencia-profissional .nome-empresa')
      .should('have.css', 'font-size')
      .and('match', /1[6-9]px|[2-9]\d+px/);
    
    // Verificar objetivo profissional centralizado
    cy.get('.objetivo-profissional')
      .should('have.css', 'text-align', 'center');
    
    // Verificar espaçamento entre seções
    cy.get('.secao-curriculo')
      .should('have.css', 'margin-bottom')
      .and('match', /1[0-9]px|[2-9]\d+px/);
    
    // Verificar rodapé
    cy.get('.rodape-pdf')
      .should('contain.text', 'www.ontech-rh.com.br')
      .and('have.css', 'position', 'fixed');
  });
});

// Comando para setup de dados de teste
Cypress.Commands.add('setupDadosTeste', () => {
  // Aqui você pode adicionar setup de dados específicos para testes
  cy.task('cleanDownloads');
});

// Comando para teardown após testes
Cypress.Commands.add('teardownTeste', () => {
  // Limpeza após testes se necessário
  cy.clearLocalStorage();
  cy.clearCookies();
});

// Comando para validar critérios de aceitação
Cypress.Commands.add('validarCriteriosAceitacao', (hu) => {
  switch (hu) {
    case '4684':
      // Validar critérios específicos da HU 4684
      cy.validarLayoutGP();
      cy.validarLayoutOntech();
      break;
    default:
      cy.log(`Critérios de aceitação não definidos para HU ${hu}`);
  }
});

// Interceptar requests se necessário
Cypress.Commands.add('interceptarAPI', (metodo, url, alias) => {
  cy.intercept(metodo, url).as(alias);
});

// Comando para aguardar API
Cypress.Commands.add('aguardarAPI', (alias) => {
  cy.wait(`@${alias}`);
});