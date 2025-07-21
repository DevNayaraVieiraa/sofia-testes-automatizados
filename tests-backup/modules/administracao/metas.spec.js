const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Metas - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('MET001 - Visualizar metas do período', async ({ page }) => {
        console.log('🚀 Teste: Visualizar metas');
        
        await sofia.navegarParaAdministracao();
        await sofia.clicarSubmenu('Metas');
        
        await sofia.validarTextoPresente('Metas');
        console.log('✅ Módulo metas acessível');
    });

    test('MET002 - Cadastrar nova meta', async ({ page }) => {
        console.log('🚀 Teste: Cadastrar meta');
        
        await sofia.navegarParaAdministracao();
        await sofia.clicarSubmenu('Metas');
        await sofia.clicarBotao('Cadastrar Meta');
        
        await sofia.preencherCampo('input[name*="nome"]', 'Meta de Teste');
        await sofia.preencherCampo('input[name*="valor"]', '1000');
        
        await sofia.clicarBotao('Salvar');
        console.log('✅ Meta cadastrada');
    });
});
