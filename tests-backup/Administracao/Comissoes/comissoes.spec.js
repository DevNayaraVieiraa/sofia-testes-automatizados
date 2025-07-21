const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../../base/base/SofiaTestBase');

test.describe('SOFIA - Comissões', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('CM001 - Acessar lista de comissões', async ({ page }) => {
        await sofia.navegarParaComissoes();
        await sofia.aguardarTabelaCarregar();
        
        const totalComissoes = await sofia.contarRegistros();
        expect(totalComissoes).toBeGreaterThan(0);
        
        console.log('✅ Lista de comissões funcionando');
    });

    test('CM002 - Filtrar comissões', async ({ page }) => {
        await sofia.navegarParaComissoes();
        await sofia.aguardarTabelaCarregar();
        
        await sofia.preencherFiltro('comissão', 'teste');
        await sofia.clicarPesquisar();
        
        console.log('✅ Filtro de comissões aplicado');
    });

    test('CM003 - Verificar níveis de vaga', async ({ page }) => {
        await sofia.navegarParaComissoes();
        await sofia.aguardarTabelaCarregar();
        
        const niveisVaga = page.locator('td').filter({ hasText: /Sênior|Júnior|Pleno/ });
        const totalNiveis = await niveisVaga.count();
        
        console.log(`✅ Níveis de vaga encontrados: ${totalNiveis}`);
    });
});
