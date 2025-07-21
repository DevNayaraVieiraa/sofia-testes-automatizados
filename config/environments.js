/**
 * Configurações de ambiente para testes
 * Sistema SOFIA
 */

const environments = {
    development: {
        name: 'Desenvolvimento',
        baseURL: 'https://dev-sofia.cloud.gpnet.com.br/',
        login: {
            email: process.env.DEV_LOGIN_EMAIL || 'nayara.vieira@gpnet.com.br',
            password: process.env.DEV_LOGIN_PASSWORD || 'Ujvitaqe1!'
        },
        database: {
            host: 'dev-db.sofia.com.br',
            port: 5432,
            name: 'sofia_dev'
        },
        api: {
            baseURL: 'https://api-dev.sofia.com.br/',
            timeout: 30000
        },
        features: {
            debugMode: true,
            slowMo: 1000,
            headless: false,
            screenshots: true,
            videos: true
        }
    },
    
    staging: {
        name: 'Homologação',
        baseURL: 'https://staging-sofia.cloud.gpnet.com.br/',
        login: {
            email: process.env.STAGING_LOGIN_EMAIL || 'teste@gpnet.com.br',
            password: process.env.STAGING_LOGIN_PASSWORD || 'Teste123!'
        },
        database: {
            host: 'staging-db.sofia.com.br',
            port: 5432,
            name: 'sofia_staging'
        },
        api: {
            baseURL: 'https://api-staging.sofia.com.br/',
            timeout: 30000
        },
        features: {
            debugMode: false,
            slowMo: 500,
            headless: false,
            screenshots: true,
            videos: false
        }
    },
    
    production: {
        name: 'Produção',
        baseURL: 'https://sofia.cloud.gpnet.com.br/',
        login: {
            email: process.env.PROD_LOGIN_EMAIL || '',
            password: process.env.PROD_LOGIN_PASSWORD || ''
        },
        database: {
            host: 'prod-db.sofia.com.br',
            port: 5432,
            name: 'sofia_prod'
        },
        api: {
            baseURL: 'https://api.sofia.com.br/',
            timeout: 30000
        },
        features: {
            debugMode: false,
            slowMo: 0,
            headless: true,
            screenshots: false,
            videos: false
        }
    }
};

/**
 * Obtém a configuração do ambiente atual
 */
function getCurrentEnvironment() {
    const env = process.env.TEST_ENV || 'development';
    return environments[env] || environments.development;
}

/**
 * Obtém configuração específica por nome
 */
function getEnvironment(name) {
    return environments[name] || environments.development;
}

/**
 * Lista todos os ambientes disponíveis
 */
function listEnvironments() {
    return Object.keys(environments);
}

/**
 * Valida se um ambiente existe
 */
function validateEnvironment(name) {
    return environments.hasOwnProperty(name);
}

module.exports = {
    environments,
    getCurrentEnvironment,
    getEnvironment,
    listEnvironments,
    validateEnvironment
};
