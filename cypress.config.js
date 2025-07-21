// cypress.config.js
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // URL base corrigida para o ambiente de desenvolvimento
    baseUrl: 'https://dev-sofia.cloud.gpnet.com.br',
    
    // Configurações de timeout
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    pageLoadTimeout: 30000,
    
    // Configurações de viewport
    viewportWidth: 1280,
    viewportHeight: 720,
    
    // Configurações de vídeo e screenshots
    video: true,
    screenshotOnRunFailure: true,
    
    // Configurações de retry para testes flaky
    retries: {
      runMode: 2,
      openMode: 0
    },
    
    // Configurações de relatório
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: false,
      html: true,
      json: true,
      timestamp: 'mmddyyyy_HHMMss'
    },
    
    // Configurações de segurança
    chromeWebSecurity: false,
    
    // Configurações de interceptação
    
    setupNodeEvents(on, config) {
      // Configurar plugins aqui se necessário
      
      // Plugin para relatórios
      require('cypress-mochawesome-reporter/plugin')(on);
      
      // Plugin para limpeza de downloads
      on('task', {
        cleanDownloads() {
          const fs = require('fs');
          const path = require('path');
          const downloadFolder = path.join(__dirname, 'cypress', 'downloads');
          
          if (fs.existsSync(downloadFolder)) {
            fs.rmSync(downloadFolder, { recursive: true, force: true });
          }
          
          return null;
        }
      });
      
      return config;
    },
    
    // Especificar padrões de arquivos
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    
    // Configurações de ambiente
    env: {
      // Credenciais de teste (use variáveis de ambiente para produção)
      testEmail: 'teste@sofia.com.br',
      testPassword: 'senha123',
      
      // URLs específicas
      loginUrl: '/login',
      dashboardUrl: '/dashboard',
      curriculosUrl: '/curriculos',
      
      // Configurações de ambiente
      ambiente: 'desenvolvimento'
    }
  }
});