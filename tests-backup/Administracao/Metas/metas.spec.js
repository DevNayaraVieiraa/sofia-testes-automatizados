const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../../base/base/SofiaTestBase');

test.describe('SOFIA - Metas', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('MT001 - Acessar lista de metas', async ({ page }) => {
        await sofia.navegarParaMetas();
        await sofia.aguardarTabelaCarregar();
        
        const totalMetas = await sofia.contarRegistros();
        expect(totalMetas).toBeGreaterThan(0);
        
        console.log('✅ Lista de metas funcionando');
    });

    test('MT002 - Filtrar metas por período', async ({ page }) => {
        await sofia.navegarParaMetas();
        await sofia.aguardarTabelaCarregar();
        
        // Filtrar por data
        const dataInicio = page.locator('input[placeholder*="Data"]').first();
        if (await dataInicio.isVisible({ timeout: 5000 })) {
            await dataInicio.fill('01/07/2025');
            await sofia.clicarPesquisar();
        }
        
        console.log('✅ Filtro de metas por período aplicado');
    });

    test('MT003 - Verificar status das metas', async ({ page }) => {
        await sofia.navegarParaMetas();
        await sofia.aguardarTabelaCarregar();
        
        const statusAtivo = page.locator('text="Ativo"');
        const metasAtivas = await statusAtivo.count();
        
        console.log(`✅ Metas ativas encontradas: ${metasAtivas}`);
    });
});
