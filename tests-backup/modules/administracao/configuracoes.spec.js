const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Configurações Administrativas - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('ADMC001 - Acessar configurações administrativas', async ({ page }) => {
        console.log('🚀 Teste: Configurações administrativas');
        
        await sofia.navegarParaAdministracao();
        await sofia.clicarSubmenu('Configurações');
        
        await sofia.validarTextoPresente('Configurações');
        console.log('✅ Configurações administrativas acessíveis');
    });

    test('ADMC002 - Configurar parâmetros do sistema', async ({ page }) => {
        console.log('🚀 Teste: Parâmetros do sistema');
        
        await sofia.navegarParaAdministracao();
        await sofia.clicarSubmenu('Configurações');
        
        const parametros = page.locator('input, select, textarea');
        const totalParametros = await parametros.count();
        
        console.log(`✅  parâmetros encontrados`);
    });
});

