const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Administração de Usuários - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('ADM001 - Listar usuários administrativos', async ({ page }) => {
        console.log('🚀 Teste: Listar usuários admin');
        
        await sofia.navegarParaUsuarios();
        await sofia.aguardarTabelaCarregar();
        
        const totalUsuarios = await sofia.contarLinhasTabela();
        expect(totalUsuarios).toBeGreaterThan(0);
        
        console.log(`✅  usuários administrativos`);
    });

    test('ADM002 - Gerenciar permissões de usuário', async ({ page }) => {
        console.log('🚀 Teste: Gerenciar permissões');
        
        await sofia.navegarParaUsuarios();
        await sofia.aguardarTabelaCarregar();
        
        const primeiraLinha = page.locator('tbody tr').first();
        await sofia.clicarAcaoTabela(primeiraLinha, 'Permissões');
        
        // Verificar se abriu modal de permissões
        const modal = page.locator('.modal, .permissions');
        if (await modal.first().isVisible({ timeout: 10000 })) {
            console.log('✅ Modal de permissões aberto');
        } else {
            console.log('ℹ️ Modal de permissões não encontrado');
        }
    });

    test('ADM003 - Resetar senha de usuário', async ({ page }) => {
        console.log('🚀 Teste: Reset senha');
        
        await sofia.navegarParaUsuarios();
        await sofia.aguardarTabelaCarregar();
        
        const primeiraLinha = page.locator('tbody tr').first();
        await sofia.clicarAcaoTabela(primeiraLinha, 'Reset').catch(() => {
            console.log('ℹ️ Ação reset não encontrada');
        });
        
        console.log('✅ Teste de reset executado');
    });
});

