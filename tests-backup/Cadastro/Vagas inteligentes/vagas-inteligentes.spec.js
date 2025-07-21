const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../../base/base/SofiaTestBase');

test.describe('SOFIA - Vagas Inteligentes', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('VI001 - Acessar vagas inteligentes', async ({ page }) => {
        await sofia.navegarParaVagasInteligentes();
        await sofia.aguardarTabelaCarregar();
        
        const totalVagas = await sofia.contarRegistros();
        expect(totalVagas).toBeGreaterThan(0);
        
        console.log('✅ Vagas Inteligentes funcionando');
    });

    test('VI002 - Filtrar vagas inteligentes por código', async ({ page }) => {
        await sofia.navegarParaVagasInteligentes();
        await sofia.aguardarTabelaCarregar();
        
        await sofia.preencherFiltro('Código da vaga', '377');
        await sofia.clicarPesquisar();
        
        console.log('✅ Filtro de vagas inteligentes aplicado');
    });

    test('VI003 - Clicar em ações da vaga inteligente', async ({ page }) => {
        await sofia.navegarParaVagasInteligentes();
        await sofia.aguardarTabelaCarregar();
        
        const clicou = await sofia.clicarIconeAcao(1, 'visualizar');
        expect(clicou).toBe(true);
        
        console.log('✅ Ação em vaga inteligente executada');
    });
});
