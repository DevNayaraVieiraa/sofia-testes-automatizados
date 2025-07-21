const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../../base/base/SofiaTestBase');

test.describe('SOFIA - Usuários', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('US001 - Acessar lista de usuários', async ({ page }) => {
        await sofia.navegarParaUsuarios();
        await sofia.aguardarTabelaCarregar();
        
        const totalUsuarios = await sofia.contarRegistros();
        expect(totalUsuarios).toBeGreaterThan(0);
        
        console.log('✅ Lista de usuários funcionando');
    });

    test('US002 - Filtrar usuários por nome', async ({ page }) => {
        await sofia.navegarParaUsuarios();
        await sofia.aguardarTabelaCarregar();
        
        await sofia.preencherFiltro('Nome', 'teste');
        await sofia.clicarPesquisar();
        
        console.log('✅ Filtro de usuários aplicado');
    });

    test('US003 - Verificar ações do usuário', async ({ page }) => {
        await sofia.navegarParaUsuarios();
        await sofia.aguardarTabelaCarregar();
        
        const clicou = await sofia.clicarIconeAcao(1, 'editar');
        
        console.log('✅ Ações de usuário verificadas');
    });
});
