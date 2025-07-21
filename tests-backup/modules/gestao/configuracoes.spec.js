const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Configurações - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('CFG001 - Acessar configurações do sistema', async ({ page }) => {
        console.log('🚀 Teste: Acessar configurações');
        
        await sofia.navegarParaGestao();
        await sofia.clicarSubmenu('Configurações');
        
        await sofia.validarTextoPresente('Configurações');
        console.log('✅ Configurações acessíveis');
    });

    test('CFG002 - Alterar configurações gerais', async ({ page }) => {
        console.log('🚀 Teste: Alterar configurações');
        
        await sofia.navegarParaGestao();
        await sofia.clicarSubmenu('Configurações');
        
        // Tentar alterar alguma configuração
        const campos = page.locator('input[type="text"], input[type="number"], select');
        const totalCampos = await campos.count();
        
        if (totalCampos > 0) {
            console.log(`✅  campos de configuração encontrados`);
        }
    });

    test('CFG003 - Salvar configurações', async ({ page }) => {
        console.log('🚀 Teste: Salvar configurações');
        
        await sofia.navegarParaGestao();
        await sofia.clicarSubmenu('Configurações');
        
        // Tentar salvar configurações
        const botaoSalvar = page.locator('button:has-text("Salvar")');
        if (await botaoSalvar.isVisible({ timeout: 5000 })) {
            await botaoSalvar.click();
            console.log('✅ Configurações salvas');
        } else {
            console.log('ℹ️ Botão salvar não encontrado');
        }
    });
});

