const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Cadastro de Empresas - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('EM001 - Listar empresas cadastradas', async ({ page }) => {
        console.log('🚀 Teste: Listar empresas');
        
        await sofia.navegarParaCadastro();
        await sofia.clicarSubmenu('Empresas');
        await sofia.aguardarTabelaCarregar();
        
        const totalEmpresas = await sofia.contarLinhasTabela();
        console.log(`✅  empresas listadas`);
    });

    test('EM002 - Cadastrar nova empresa', async ({ page }) => {
        console.log('🚀 Teste: Cadastrar empresa');
        
        await sofia.navegarParaCadastro();
        await sofia.clicarSubmenu('Empresas');
        await sofia.clicarBotao('Cadastrar Empresa');
        
        const timestamp = Date.now();
        await sofia.preencherCampo('input[name*="razao"]', Empresa  Ltda);
        await sofia.preencherCampo('input[name*="fantasia"]', Empresa );
        await sofia.preencherCampo('input[name*="cnpj"]', '98.765.432/0001-10');
        
        await sofia.clicarBotao('Salvar');
        await sofia.validarTextoPresente('Empresa cadastrada');
        
        console.log('✅ Empresa cadastrada');
    });

    test('EM003 - Buscar empresa por nome', async ({ page }) => {
        console.log('🚀 Teste: Buscar empresa');
        
        await sofia.navegarParaCadastro();
        await sofia.clicarSubmenu('Empresas');
        
        await sofia.preencherCampo('input[name*="busca"]', 'Empresa');
        await sofia.clicarBotao('Buscar');
        
        await page.waitForTimeout(2000);
        const resultados = await sofia.contarLinhasTabela();
        
        console.log(`✅  empresas encontradas`);
    });
});

