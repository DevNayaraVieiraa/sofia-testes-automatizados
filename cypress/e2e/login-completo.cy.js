
describe('SofIA - Login Completo', () => {
  beforeEach(() => {
    cy.visit('https://sofia-portal.gpnet.com.br/login');
  });

  it('Deve realizar login com sucesso', () => {
    // Preencher campos de login
    cy.get('[data-cy="email"]').type('admin@gpnet.com.br');
    cy.get('[data-cy="password"]').type('admin123');
    
    // Clicar no botão de login
    cy.get('[data-cy="login-button"]').click();
    
    // Verificar se foi redirecionado para dashboard
    cy.url().should('include', '/dashboard');
    
    // Verificar se existe algum elemento que confirme o login
    cy.get('body').should('contain', 'Dashboard');
    
    // Capturar screenshot de sucesso
    cy.screenshot('login-realizado');
  });

  it('Deve exibir erro com credenciais inválidas', () => {
    // Preencher com credenciais inválidas
    cy.get('[data-cy="email"]').type('usuario@invalido.com');
    cy.get('[data-cy="password"]').type('senhaerrada');
    
    // Clicar no botão de login
    cy.get('[data-cy="login-button"]').click();
    
    // Aguardar e verificar mensagem de erro
    cy.get('body').should('contain', 'Credenciais inválidas');
    
    // Verificar se ainda está na página de login
    cy.url().should('include', '/login');
  });

  it('Deve validar campos obrigatórios', () => {
    // Tentar fazer login sem preencher campos
    cy.get('[data-cy="login-button"]').click();
    
    // Verificar mensagens de validação
    cy.get('body').should('contain', 'E-mail é obrigatório');
    cy.get('body').should('contain', 'Senha é obrigatória');
  });
});