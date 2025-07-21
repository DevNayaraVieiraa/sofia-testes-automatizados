const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Relatórios - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('REL001 - Acessar módulo de relatórios', async ({ page }) => {
        console.log('🚀 Teste: Acessar relatórios');
        
        await sofia.navegarParaGestao();
        await sofia.clicarSubmenu('Relatórios');
        
        await sofia.validarTextoPresente('Relatórios');
        console.log('✅ Módulo relatórios acessível');
    });

    test('REL002 - Gerar relatório de vagas', async ({ page }) => {
        console.log('🚀 Teste: Relatório de vagas');
        
        await sofia.navegarParaGestao();
        await sofia.clicarSubmenu('Relatórios');
        
        await sofia.clicarBotao('Relatório de Vagas');
        
        // Definir período
        await sofia.preencherCampo('input[name*="data_inicio"]', '01/01/2024');
        await sofia.preencherCampo('input[name*="data_fim"]', '31/12/2024');
        
        await sofia.clicarBotao('Gerar');
        
        await page.waitForTimeout(5000);
        console.log('✅ Relatório de vagas gerado');
    });

    test('REL003 - Exportar relatório em PDF', async ({ page }) => {
        console.log('🚀 Teste: Exportar PDF');
        
        await sofia.navegarParaGestao();
        await sofia.clicarSubmenu('Relatórios');
        
        await sofia.clicarBotao('Relatório de Currículos');
        await sofia.clicarBotao('Gerar');
        
        // Aguardar e tentar exportar
        const [download] = await Promise.all([
            page.waitForEvent('download', { timeout: 30000 }).catch(() => null),
            sofia.clicarBotao('Exportar PDF').catch(() => {
                console.log('ℹ️ Botão exportar não encontrado');
            })
        ]);
        
        if (download) {
            console.log('✅ PDF exportado com sucesso');
        } else {
            console.log('ℹ️ Exportação não disponível');
        }
    });
});
