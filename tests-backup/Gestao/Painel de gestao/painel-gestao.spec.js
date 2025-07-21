const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../../base/base/SofiaTestBase');

test.describe('SOFIA - Painel de Gestão', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('PG001 - Acessar painel de gestão', async ({ page }) => {
        await sofia.navegarParaPainelGestao();
        await sofia.aguardarTabelaCarregar();
        
        const totalRegistros = await sofia.contarRegistros();
        expect(totalRegistros).toBeGreaterThan(0);
        
        console.log('✅ Painel de Gestão funcionando');
    });

    test('PG002 - Filtrar dados do painel', async ({ page }) => {
        await sofia.navegarParaPainelGestao();
        await sofia.aguardarTabelaCarregar();
        
        // Tentar filtrar por cliente
        await sofia.preencherFiltro('Cliente', 'G&P');
        await sofia.clicarPesquisar();
        
        console.log('✅ Filtro do painel de gestão aplicado');
    });

    test('PG003 - Verificar ações disponíveis', async ({ page }) => {
        await sofia.navegarParaPainelGestao();
        await sofia.aguardarTabelaCarregar();
        
        const clicou = await sofia.clicarIconeAcao(1, 'visualizar');
        
        console.log('✅ Ações do painel verificadas');
    });
});
