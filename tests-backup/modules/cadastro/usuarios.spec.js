const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Cadastro de Usuários - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('US001 - Listar usuários do sistema', async ({ page }) => {
        console.log('🚀 Teste: Listar usuários');
        
        await sofia.navegarParaCadastro();
        await sofia.clicarSubmenu('Usuários');
        await sofia.aguardarTabelaCarregar();
        
        const totalUsuarios = await sofia.contarLinhasTabela();
        console.log(`✅  usuários listados`);
    });

    test('US002 - Cadastrar novo usuário', async ({ page }) => {
        console.log('🚀 Teste: Cadastrar usuário');
        
        await sofia.navegarParaCadastro();
        await sofia.clicarSubmenu('Usuários');
        await sofia.clicarBotao('Cadastrar Usuário');
        
        const timestamp = Date.now();
        await sofia.preencherCampo('input[name*="nome"]', Usuario );
        await sofia.preencherCampo('input[name*="email"]', usuario@teste.com);
        await sofia.preencherCampo('input[name*="senha"]', 'Teste123!');
        await sofia.selecionarOpcao('select[name*="perfil"]', 'Operador');
        
        await sofia.clicarBotao('Salvar');
        await sofia.validarTextoPresente('Usuário cadastrado');
        
        console.log('✅ Usuário cadastrado');
    });

    test('US003 - Alterar status do usuário', async ({ page }) => {
        console.log('🚀 Teste: Alterar status');
        
        await sofia.navegarParaCadastro();
        await sofia.clicarSubmenu('Usuários');
        await sofia.aguardarTabelaCarregar();
        
        const primeiraLinha = page.locator('tbody tr').first();
        await sofia.clicarAcaoTabela(primeiraLinha, 'Status');
        
        await page.waitForTimeout(2000);
        console.log('✅ Status alterado');
    });
});

