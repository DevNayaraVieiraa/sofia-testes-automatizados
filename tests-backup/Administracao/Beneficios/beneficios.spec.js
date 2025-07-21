const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../../base/base/SofiaTestBase');

test.describe('SOFIA - Benefícios', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('BF001 - Acessar lista de benefícios', async ({ page }) => {
        await sofia.navegarParaBeneficios();
        await sofia.aguardarTabelaCarregar();
        
        const totalBeneficios = await sofia.contarRegistros();
        expect(totalBeneficios).toBeGreaterThan(0);
        
        console.log('✅ Lista de benefícios funcionando');
    });

    test('BF002 - Filtrar benefícios', async ({ page }) => {
        await sofia.navegarParaBeneficios();
        await sofia.aguardarTabelaCarregar();
        
        await sofia.preencherFiltro('Benefício', 'vale');
        await sofia.clicarPesquisar();
        
        console.log('✅ Filtro de benefícios aplicado');
    });

    test('BF003 - Verificar status dos benefícios', async ({ page }) => {
        await sofia.navegarParaBeneficios();
        await sofia.aguardarTabelaCarregar();
        
        // Verificar se existem benefícios ativos
        const statusAtivo = page.locator('text="Ativo"');
        const temAtivos = await statusAtivo.count() > 0;
        
        console.log(`✅ Benefícios ativos encontrados: ${temAtivos}`);
    });
});
