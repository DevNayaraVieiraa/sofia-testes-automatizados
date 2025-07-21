const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../../base/base/SofiaTestBase');

test.describe('SOFIA - Fechamento Interno', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('FI001 - Acessar fechamento interno', async ({ page }) => {
        await sofia.navegarParaFechamentoInterno();
        await sofia.aguardarTabelaCarregar();
        
        const totalFechamentos = await sofia.contarRegistros();
        expect(totalFechamentos).toBeGreaterThan(0);
        
        console.log('✅ Fechamento Interno funcionando');
    });

    test('FI002 - Filtrar por período', async ({ page }) => {
        await sofia.navegarParaFechamentoInterno();
        await sofia.aguardarTabelaCarregar();
        
        // Filtrar por mês/ano
        const mesSelect = page.locator('select').first();
        if (await mesSelect.isVisible({ timeout: 5000 })) {
            await mesSelect.selectOption('7'); // Julho
            await sofia.clicarPesquisar();
        }
        
        console.log('✅ Filtro por período aplicado');
    });
});
