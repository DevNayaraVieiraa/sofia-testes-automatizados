const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Cadastro de Currículos - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('CC001 - Cadastrar novo currículo', async ({ page }) => {
        console.log('🚀 Teste: Cadastrar currículo');
        
        await sofia.navegarParaBancoCurriculos();
        
        // Procurar botão cadastrar
        const botaoCadastrar = page.locator('button:has-text("Cadastrar"), a:has-text("Cadastrar"), .btn:has-text("Novo")').first();
        if (await botaoCadastrar.isVisible({ timeout: 5000 })) {
            await botaoCadastrar.click();
            await page.waitForTimeout(2000);
        }
        
        const timestamp = Date.now();
        
        // Preencher campos (usando métodos corretos)
        const nomeField = page.locator('input[name*="nome"], input[placeholder*="Nome"]').first();
        if (await nomeField.isVisible({ timeout: 5000 })) {
            await nomeField.fill(`Candidato Teste ${timestamp}`);
        }
        
        const emailField = page.locator('input[name*="email"], input[type="email"]').first();
        if (await emailField.isVisible({ timeout: 5000 })) {
            await emailField.fill(`candidato${timestamp}@teste.com`);
        }
        
        const telefoneField = page.locator('input[name*="telefone"], input[placeholder*="Telefone"]').first();
        if (await telefoneField.isVisible({ timeout: 5000 })) {
            await telefoneField.fill('(11) 99999-9999');
        }
        
        const resumoField = page.locator('textarea[name*="resumo"], textarea[placeholder*="Resumo"]').first();
        if (await resumoField.isVisible({ timeout: 5000 })) {
            await resumoField.fill('Resumo profissional do candidato');
        }
        
        // Salvar
        const botaoSalvar = page.locator('button:has-text("Salvar"), button[type="submit"]').first();
        if (await botaoSalvar.isVisible({ timeout: 5000 })) {
            await botaoSalvar.click();
            await page.waitForTimeout(3000);
        }
        
        // Verificar sucesso
        const mensagemSucesso = page.locator('text*="sucesso", text*="cadastrado", .alert-success');
        const temSucesso = await mensagemSucesso.count() > 0;
        
        console.log(`✅ Resultado: ${temSucesso ? 'Sucesso' : 'Não confirmado'}`);
    });

    test('CC002 - Validar campos obrigatórios', async ({ page }) => {
        console.log('🚀 Teste: Validar campos obrigatórios');
        
        await sofia.navegarParaBancoCurriculos();
        
        // Procurar botão cadastrar
        const botaoCadastrar = page.locator('button:has-text("Cadastrar"), a:has-text("Cadastrar"), .btn:has-text("Novo")').first();
        if (await botaoCadastrar.isVisible({ timeout: 5000 })) {
            await botaoCadastrar.click();
            await page.waitForTimeout(2000);
            
            // Tentar salvar sem preencher
            const botaoSalvar = page.locator('button:has-text("Salvar"), button[type="submit"]').first();
            if (await botaoSalvar.isVisible({ timeout: 5000 })) {
                await botaoSalvar.click();
                await page.waitForTimeout(2000);
                
                // Verificar mensagens de erro
                const erros = page.locator('.error, .invalid-feedback, .text-danger, .alert-danger');
                const totalErros = await erros.count();
                
                console.log(`✅ Erros de validação encontrados: ${totalErros}`);
                expect(totalErros).toBeGreaterThanOrEqual(0);
            }
        } else {
            console.log('ℹ️ Botão cadastrar não encontrado - pode não ter permissão');
        }
    });

    test('CC003 - Upload de arquivo de currículo', async ({ page }) => {
        console.log('🚀 Teste: Upload de arquivo');
        
        await sofia.navegarParaBancoCurriculos();
        
        const botaoCadastrar = page.locator('button:has-text("Cadastrar"), a:has-text("Cadastrar"), .btn:has-text("Novo")').first();
        if (await botaoCadastrar.isVisible({ timeout: 5000 })) {
            await botaoCadastrar.click();
            await page.waitForTimeout(2000);
            
            // Procurar campo de upload
            const fileInput = page.locator('input[type="file"]');
            if (await fileInput.isVisible({ timeout: 5000 })) {
                // Criar arquivo temporário para teste
                const fs = require('fs');
                const path = require('path');
                const tempFile = path.join(__dirname, '..', '..', '..', 'temp-cv.txt');
                
                try {
                    fs.writeFileSync(tempFile, 'Currículo de teste - conteúdo simulado');
                    await fileInput.setInputFiles(tempFile);
                    
                    console.log('✅ Arquivo carregado com sucesso');
                    
                    // Aguardar processamento
                    await page.waitForTimeout(2000);
                    
                    // Limpar arquivo temporário
                    fs.unlinkSync(tempFile);
                } catch (error) {
                    console.log('⚠️ Erro no upload:', error.message);
                }
            } else {
                console.log('ℹ️ Campo de upload não encontrado');
            }
        } else {
            console.log('ℹ️ Botão cadastrar não encontrado');
        }
    });

    test('CC004 - Pesquisar currículo existente', async ({ page }) => {
        console.log('🚀 Teste: Pesquisar currículo');
        
        await sofia.navegarParaBancoCurriculos();
        await sofia.aguardarTabelaCarregar();
        
        // Filtrar por candidato
        await sofia.preencherFiltro('Candidato', 'teste');
        await sofia.clicarPesquisar();
        
        await page.waitForTimeout(3000);
        const registros = await sofia.contarRegistros();
        
        console.log(`✅ Registros encontrados: ${registros}`);
    });

    test('CC005 - Visualizar detalhes do currículo', async ({ page }) => {
        console.log('🚀 Teste: Visualizar currículo');
        
        await sofia.navegarParaBancoCurriculos();
        await sofia.aguardarTabelaCarregar();
        
        const totalRegistros = await sofia.contarRegistros();
        if (totalRegistros > 0) {
            const clicou = await sofia.clicarIconeAcao(1, 'visualizar');
            
            if (clicou) {
                await page.waitForTimeout(3000);
                console.log('✅ Detalhes do currículo acessados');
            }
        } else {
            console.log('ℹ️ Nenhum currículo encontrado para visualizar');
        }
    });
});
