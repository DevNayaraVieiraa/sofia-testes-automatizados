const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Benefícios - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('BEN001 - Listar benefícios cadastrados', async ({ page }) => {
        console.log('🚀 Teste: Listar benefícios');
        
        await sofia.navegarParaAdministracao();
        await sofia.clicarSubmenu('Benefícios');
        await sofia.aguardarTabelaCarregar();
        
        const totalBeneficios = await sofia.contarLinhasTabela();
        console.log(`✅  benefícios listados`);
    });

    test('BEN002 - Cadastrar novo benefício', async ({ page }) => {
        console.log('🚀 Teste: Cadastrar benefício');
        
        await sofia.navegarParaAdministracao();
        await sofia.clicarSubmenu('Benefícios');
        await sofia.clicarBotao('Cadastrar Benefício');
        
        const timestamp = Date.now();
        await sofia.preencherCampo('input[name*="nome"]', Benefício );
        await sofia.preencherCampo('textarea[name*="descricao"]', 'Descrição do benefício');
        
        await sofia.clicarBotao('Salvar');
        await sofia.validarTextoPresente('Benefício cadastrado');
        
        console.log('✅ Benefício cadastrado');
    });
});

