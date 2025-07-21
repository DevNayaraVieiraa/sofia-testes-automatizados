// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 120000, // 2 minutos por teste
  expect: {
    timeout: 30000 // 30 segundos para assertions
  },
  
  fullyParallel: false, // Importante para testes que dependem de estado
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : 2, // Reduzido para evitar conflitos
  
  reporter: [
    ['html'],
    ['list'],
    ['json', { outputFile: 'test-results.json' }]
  ],
  
  use: {
    baseURL: 'https://dev-sofia.cloud.gpnet.com.br',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    
    // Configurações importantes para SPAs
    navigationTimeout: 60000,
    actionTimeout: 30000,
    
    // Headers e contexto
    extraHTTPHeaders: {
      'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8'
    },
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo'
  },

  projects: [
    // Projeto principal - Módulos organizados
    {
      name: 'modules',
      testMatch: 'tests/modules/**/*.spec.js',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: [
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor',
            '--no-sandbox',
            '--disable-dev-shm-usage' // Adicionar para estabilidade
          ]
        }
      },
    },
    
    // Projeto para HUs originais (compatibilidade)
    {
      name: 'user-stories',
      testMatch: 'tests/tests/user-stories/**/*.spec.js',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: [
            '--disable-web-security',
            '--disable-features=VizDisplayCompositor',
            '--no-sandbox',
            '--disable-dev-shm-usage'
          ]
        }
      },
    },
    
    // Projeto para testes de regressão (todos os HUs originais na raiz)
    {
      name: 'regression',
      testMatch: 'tests/hu-*.spec.js',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: [
            '--disable-dev-shm-usage'
          ]
        }
      },
    },

    // Projeto para testes específicos de auth
    {
      name: 'auth',
      testMatch: 'tests/modules/auth/**/*.spec.js',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 }
      },
    }
  ]
});
