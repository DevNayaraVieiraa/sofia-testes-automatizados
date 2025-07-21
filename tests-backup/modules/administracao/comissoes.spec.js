const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Comissões - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('COM001 - Visualizar comissões', async ({ page }) => {
        console.log('🚀 Teste: Visualizar comissões');
        
        await sofia.navegarParaAdministracao();
        await sofia.clicarSubmenu('Comissões');
        
        await sofia.validarTextoPresente('Comissões');
        console.log('✅ Módulo comissões acessível');
    });

    test('COM002 - Calcular comissões do período', async ({ page }) => {
        console.log('🚀 Teste: Calcular comissões');
        
        await sofia.navegarParaAdministracao();
        await sofia.clicarSubmenu('Comissões');
        
        await sofia.clicarBotao('Calcular Comissões');
        await page.waitForTimeout(3000);
        
        console.log('✅ Cálculo de comissões executado');
    });
});
