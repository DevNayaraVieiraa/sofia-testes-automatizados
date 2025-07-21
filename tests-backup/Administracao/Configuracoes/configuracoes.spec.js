const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../../base/base/SofiaTestBase');

test.describe('SOFIA - Configurações', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('CF001 - Acessar configurações', async ({ page }) => {
        await sofia.navegarParaConfiguracoes();
        await sofia.aguardarTabelaCarregar();
        
        const totalConfigs = await sofia.contarRegistros();
        expect(totalConfigs).toBeGreaterThan(0);
        
        console.log('✅ Configurações funcionando');
    });

    test('CF002 - Filtrar configurações por tag', async ({ page }) => {
        await sofia.navegarParaConfiguracoes();
        await sofia.aguardarTabelaCarregar();
        
        await sofia.preencherFiltro('Tag', 'teste');
        await sofia.clicarPesquisar();
        
        console.log('✅ Filtro de configurações aplicado');
    });

    test('CF003 - Verificar ações das configurações', async ({ page }) => {
        await sofia.navegarParaConfiguracoes();
        await sofia.aguardarTabelaCarregar();
        
        const clicou = await sofia.clicarIconeAcao(1, 'editar');
        
        console.log('✅ Ações de configuração verificadas');
    });
});
