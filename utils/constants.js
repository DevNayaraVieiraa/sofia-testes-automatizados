/**
 * Constantes para testes automatizados
 * Sistema SOFIA
 */

const CONSTANTS = {
    // URLs do sistema
    URLS: {
        DEV: 'https://dev-sofia.cloud.gpnet.com.br/',
        STAGING: 'https://staging-sofia.cloud.gpnet.com.br/',
        PRODUCTION: 'https://sofia.cloud.gpnet.com.br/'
    },
    
    // Timeouts em milissegundos
    TIMEOUTS: {
        SHORT: 5000,      // 5 segundos
        MEDIUM: 10000,    // 10 segundos
        LONG: 30000,      // 30 segundos
        VERY_LONG: 60000, // 1 minuto
        LOGIN: 15000,     // 15 segundos
        LOAD_PAGE: 20000, // 20 segundos
        DOWNLOAD: 45000   // 45 segundos
    },
    
    // Seletores comuns
    SELECTORS: {
        // Botões
        BUTTONS: {
            SAVE: 'button:has-text("Salvar"), button[type="submit"]',
            CANCEL: 'button:has-text("Cancelar"), button:has-text("Fechar")',
            EDIT: 'button:has-text("Editar"), a[title*="Editar"]',
            DELETE: 'button:has-text("Excluir"), a[title*="Excluir"]',
            SEARCH: 'button:has-text("Buscar"), button:has-text("Pesquisar")',
            ADD: 'button:has-text("Adicionar"), button:has-text("Cadastrar")'
        },
        
        // Campos de formulário
        FORM_FIELDS: {
            EMAIL: 'input[type="email"], input[name*="email"], input[placeholder*="email" i]',
            PASSWORD: 'input[type="password"]',
            NAME: 'input[name*="nome"], input[placeholder*="nome" i]',
            PHONE: 'input[name*="telefone"], input[placeholder*="telefone" i]',
            CNPJ: 'input[name*="cnpj"], input[placeholder*="cnpj" i]',
            CPF: 'input[name*="cpf"], input[placeholder*="cpf" i]'
        },
        
        // Elementos de tabela
        TABLE: {
            CONTAINER: 'table, .table, [role="table"]',
            ROWS: 'tbody tr, tr:not(:first-child)',
            FIRST_ROW: 'tbody tr:first-child',
            HEADERS: 'thead th, th'
        },
        
        // Elementos de modal
        MODAL: {
            CONTAINER: '.modal, [role="dialog"], .popup',
            CLOSE: '.modal .close, [aria-label="Close"], button:has-text("×")',
            BACKDROP: '.modal-backdrop, .overlay'
        },
        
        // Elementos de navegação
        NAVIGATION: {
            MENU: '.menu, .navbar, .sidebar',
            MENU_ITEM: '.menu-item, .nav-item',
            SUBMENU: '.submenu, .dropdown-menu'
        },
        
        // Elementos de feedback
        FEEDBACK: {
            SUCCESS: '.alert-success, .success, .toast-success',
            ERROR: '.alert-danger, .error, .toast-error, .text-danger',
            WARNING: '.alert-warning, .warning, .toast-warning',
            INFO: '.alert-info, .info, .toast-info'
        }
    },
    
    // Mensagens padrão do sistema
    MESSAGES: {
        SUCCESS: {
            SAVE: 'cadastrado com sucesso',
            UPDATE: 'atualizado com sucesso',
            DELETE: 'excluído com sucesso',
            LOGIN: 'Login realizado com sucesso'
        },
        ERROR: {
            REQUIRED_FIELD: 'campo obrigatório',
            INVALID_EMAIL: 'email inválido',
            INVALID_PHONE: 'telefone inválido',
            INVALID_CNPJ: 'CNPJ inválido',
            LOGIN_FAILED: 'falha no login'
        }
    },
    
    // Dados de teste padrão
    TEST_DATA: {
        USERS: {
            ADMIN: {
                email: 'admin@sofia.com.br',
                password: 'Admin123!'
            },
            OPERATOR: {
                email: 'operador@sofia.com.br',
                password: 'Operador123!'
            },
            TEST: {
                email: 'teste@sofia.com.br',
                password: 'Teste123!'
            }
        },
        
        COMPANIES: {
            DEFAULT: {
                name: 'Empresa Teste Ltda',
                cnpj: '12.345.678/0001-90',
                email: 'contato@empresateste.com.br',
                phone: '(11) 1234-5678'
            }
        },
        
        CANDIDATES: {
            DEFAULT: {
                name: 'João Silva Santos',
                email: 'joao.silva@email.com',
                phone: '(11) 99999-9999',
                cpf: '123.456.789-00'
            }
        }
    },
    
    // Configurações de screenshot
    SCREENSHOT: {
        QUALITY: 90,
        FULL_PAGE: true,
        ANIMATIONS: 'disabled'
    },
    
    // Configurações de relatório
    REPORT: {
        FORMATS: ['html', 'json', 'junit'],
        OUTPUT_DIR: 'reports',
        SCREENSHOT_DIR: 'reports/screenshots',
        VIDEO_DIR: 'reports/videos'
    },
    
    // Status de teste
    TEST_STATUS: {
        PASSED: 'PASSED',
        FAILED: 'FAILED',
        SKIPPED: 'SKIPPED',
        PENDING: 'PENDING'
    },
    
    // Tipos de teste
    TEST_TYPES: {
        UNIT: 'unit',
        INTEGRATION: 'integration',
        E2E: 'e2e',
        PERFORMANCE: 'performance',
        ACCESSIBILITY: 'accessibility'
    },
    
    // Navegadores suportados
    BROWSERS: {
        CHROMIUM: 'chromium',
        FIREFOX: 'firefox',
        WEBKIT: 'webkit'
    },
    
    // Ambientes de teste
    ENVIRONMENTS: {
        DEV: 'development',
        STAGING: 'staging',
        PROD: 'production'
    },
    
    // Códigos de status HTTP
    HTTP_STATUS: {
        OK: 200,
        CREATED: 201,
        BAD_REQUEST: 400,
        UNAUTHORIZED: 401,
        FORBIDDEN: 403,
        NOT_FOUND: 404,
        INTERNAL_ERROR: 500
    },
    
    // Formatos de arquivo suportados
    FILE_FORMATS: {
        PDF: 'application/pdf',
        EXCEL: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        WORD: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        IMAGE: 'image/png'
    }
};

module.exports = { CONSTANTS };
