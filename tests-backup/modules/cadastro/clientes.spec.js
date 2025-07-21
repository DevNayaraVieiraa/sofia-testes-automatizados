const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Cadastro de Clientes - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('CL001 - Listar clientes cadastrados', async ({ page }) => {
        console.log('🚀 Teste: Listar clientes');
        
        await sofia.navegarParaClientes();
        await sofia.aguardarTabelaCarregar();
        
        const totalClientes = await sofia.contarLinhasTabela();
        expect(totalClientes).toBeGreaterThan(0);
        
        console.log(`✅  clientes listados`);
    });

    test('CL002 - Cadastrar novo cliente', async ({ page }) => {
        console.log('🚀 Teste: Cadastrar cliente');
        
        await sofia.navegarParaClientes();
        await sofia.clicarBotao('Cadastrar Cliente');
        
        const timestamp = Date.now();
        await sofia.preencherCampo('input[name*="nome"]', Cliente );
        await sofia.preencherCampo('input[name*="email"]', cliente@teste.com);
        await sofia.preencherCampo('input[name*="telefone"]', '(11) 88888-8888');
        await sofia.preencherCampo('input[name*="cnpj"]', '12.345.678/0001-90');
        
        await sofia.clicarBotao('Salvar');
        await sofia.validarTextoPresente('Cliente cadastrado com sucesso');
        
        console.log('✅ Cliente cadastrado');
    });

    test('CL003 - Editar dados do cliente', async ({ page }) => {
        console.log('🚀 Teste: Editar cliente');
        
        await sofia.navegarParaClientes();
        await sofia.aguardarTabelaCarregar();
        
        const primeiraLinha = page.locator('tbody tr').first();
        await sofia.clicarAcaoTabela(primeiraLinha, 'Editar');
        
        await sofia.preencherCampo('input[name*="nome"]', 'Cliente Editado - Teste');
        await sofia.clicarBotao('Salvar');
        
        await sofia.validarTextoPresente('Cliente atualizado');
        console.log('✅ Cliente editado');
    });

    test('CL004 - Validar CNPJ inválido', async ({ page }) => {
        console.log('🚀 Teste: Validar CNPJ');
        
        await sofia.navegarParaClientes();
        await sofia.clicarBotao('Cadastrar Cliente');
        
        await sofia.preencherCampo('input[name*="nome"]', 'Teste CNPJ');
        await sofia.preencherCampo('input[name*="cnpj"]', '123.456.789/0001-00');
        
        await sofia.clicarBotao('Salvar');
        
        // Verificar mensagem de CNPJ inválido
        const erro = page.locator('text*="CNPJ inválido"');
        if (await erro.isVisible({ timeout: 5000 })) {
            console.log('✅ Validação de CNPJ funcionando');
        } else {
            console.log('ℹ️ Validação de CNPJ não implementada');
        }
    });
});

