const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Gestão de Vagas - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('GV001 - Listar todas as vagas', async ({ page }) => {
        console.log('🚀 Teste: Listar vagas');
        
        await sofia.navegarParaVagas();
        await sofia.aguardarTabelaCarregar();
        
        const totalVagas = await sofia.contarLinhasTabela();
        expect(totalVagas).toBeGreaterThan(0);
        
        console.log(`✅  vagas listadas`);
    });

    test('GV002 - Editar vaga existente', async ({ page }) => {
        console.log('🚀 Teste: Editar vaga');
        
        await sofia.navegarParaVagas();
        await sofia.aguardarTabelaCarregar();
        
        const primeiraLinha = page.locator('tbody tr').first();
        await sofia.clicarAcaoTabela(primeiraLinha, 'Editar');
        
        await sofia.preencherCampo('input[name*="titulo"]', 'Vaga Editada - Teste');
        await sofia.clicarBotao('Salvar');
        
        await sofia.validarTextoPresente('Vaga atualizada');
        console.log('✅ Vaga editada com sucesso');
    });

    test('GV003 - Filtrar vagas por status', async ({ page }) => {
        console.log('🚀 Teste: Filtrar vagas');
        
        await sofia.navegarParaVagas();
        await sofia.aguardarTabelaCarregar();
        
        // Aplicar filtro
        await sofia.selecionarOpcao('select[name*="status"]', 'Ativa');
        await sofia.clicarBotao('Filtrar');
        
        await page.waitForTimeout(2000);
        const vagasAtivas = await sofia.contarLinhasTabela();
        
        console.log(`✅  vagas ativas encontradas`);
    });

    test('GV004 - Visualizar detalhes da vaga', async ({ page }) => {
        console.log('🚀 Teste: Visualizar detalhes');
        
        await sofia.navegarParaVagas();
        await sofia.aguardarTabelaCarregar();
        
        const primeiraLinha = page.locator('tbody tr').first();
        await sofia.clicarAcaoTabela(primeiraLinha, 'Visualizar');
        
        // Verificar se abriu modal ou página de detalhes
        const detalhes = page.locator('.modal, .vaga-detalhes');
        await expect(detalhes.first()).toBeVisible();
        
        console.log('✅ Detalhes da vaga exibidos');
    });
});

