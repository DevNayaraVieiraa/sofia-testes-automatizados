const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Testes do Painel de Vagas - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('VG001 - Acessar painel de vagas e verificar dados', async ({ page }) => {
        console.log('🚀 Teste: Verificar painel de vagas');

        // Navegar para vagas
        await sofia.navegarParaVagas();
        
        // Aguardar tabela carregar
        await sofia.aguardarTabelaVagas();
        
        // Contar quantas vagas existem
        const totalVagas = await sofia.contarVagas();
        expect(totalVagas).toBeGreaterThan(0);
        
        // Verificar se os cabeçalhos estão presentes
        await expect(page.locator('th:has-text("Vaga")')).toBeVisible();
        await expect(page.locator('th:has-text("Cliente")')).toBeVisible();
        await expect(page.locator('th:has-text("Status vaga")')).toBeVisible();
        
        console.log('✅ Painel de vagas verificado com sucesso');
    });

    test('VG002 - Clicar no ícone de visualizar/editar vaga', async ({ page }) => {
        console.log('🚀 Teste: Clicar em ação da vaga');

        await sofia.navegarParaVagas();
        await sofia.aguardarTabelaVagas();
        
        // Verificar se há vagas na tabela
        const totalVagas = await sofia.contarVagas();
        
        if (totalVagas > 0) {
            // Clicar no primeiro ícone de ação da primeira vaga
            const clicouIcone = await sofia.clicarIconeAcao(1, 'visualizar');
            
            if (clicouIcone) {
                console.log('✅ Ícone de ação clicado com sucesso');
                
                // Aguardar possível mudança de tela
                await page.waitForTimeout(3000);
                
                // Capturar screenshot para verificar o resultado
                await sofia.capturarScreenshot('apos-clicar-icone');
            } else {
                console.log('⚠️ Não foi possível clicar no ícone');
            }
        } else {
            console.log('⚠️ Não há vagas na tabela para testar');
        }
    });

    test('VG003 - Testar filtros do painel', async ({ page }) => {
        console.log('🚀 Teste: Testar filtros');

        await sofia.navegarParaVagas();
        await sofia.aguardarTabelaVagas();
        
        // Tentar preencher campo de código
        await sofia.preencherCampo('input[placeholder*="Código"]', '377');
        
        // Tentar clicar no botão de pesquisar (ícone de lupa verde)
        const botaoPesquisar = page.locator('button.btn-success, .btn-success, button:has(.fa-search)').first();
        
        if (await botaoPesquisar.isVisible({ timeout: 5000 })) {
            await botaoPesquisar.click();
            console.log('✅ Botão de pesquisa clicado');
            
            await page.waitForTimeout(3000);
            
            // Verificar se filtrou
            const vagasFiltradas = await sofia.contarVagas();
            console.log(`📊 Vagas após filtro: ${vagasFiltradas}`);
        } else {
            console.log('⚠️ Botão de pesquisa não encontrado');
        }
    });
});
