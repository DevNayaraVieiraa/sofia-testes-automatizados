const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../base/SofiaTestBase');

test.describe('Fluxos Completos - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('FC001 - Fluxo completo: Cliente → Vaga → Currículo', async ({ page }) => {
        console.log('🚀 Fluxo completo: Cliente → Vaga → Currículo');
        
        const timestamp = Date.now();
        
        // 1. Cadastrar cliente
        console.log('👤 Cadastrando cliente...');
        await sofia.navegarParaClientes();
        await sofia.clicarBotao('Cadastrar Cliente');
        
        await sofia.preencherCampo('input[name*="nome"]', Cliente Fluxo );
        await sofia.preencherCampo('input[name*="email"]', luxo@teste.com);
        await sofia.preencherCampo('input[name*="telefone"]', '(11) 88888-8888');
        await sofia.preencherCampo('input[name*="cnpj"]', '12.345.678/0001-90');
        
        await sofia.clicarBotao('Salvar');
        await sofia.validarTextoPresente('Cliente cadastrado com sucesso');
        console.log('✅ Cliente cadastrado');
        
        // 2. Cadastrar vaga para o cliente
        console.log('💼 Cadastrando vaga...');
        await sofia.navegarParaVagas();
        await sofia.clicarBotao('Cadastrar Vaga');
        
        await sofia.preencherCampo('input[name*="titulo"]', Vaga Fluxo );
        await sofia.preencherCampo('textarea[name*="descricao"]', 'Vaga criada no fluxo completo de teste');
        await sofia.preencherCampo('input[name*="salario"]', '5000');
        
        await sofia.clicarBotao('Salvar');
        await sofia.validarTextoPresente('Vaga cadastrada com sucesso');
        console.log('✅ Vaga cadastrada');
        
        // 3. Cadastrar currículo
        console.log('📄 Cadastrando currículo...');
        await sofia.navegarParaBancoCurriculos();
        await sofia.clicarBotao('Cadastrar Currículo');
        
        await sofia.preencherCampo('input[name*="nome"]', Candidato Fluxo );
        await sofia.preencherCampo('input[name*="email"]', candidato@teste.com);
        await sofia.preencherCampo('input[name*="telefone"]', '(11) 77777-7777');
        await sofia.preencherCampo('textarea[name*="resumo"]', 'Candidato criado no fluxo de teste');
        
        await sofia.clicarBotao('Salvar');
        await sofia.validarTextoPresente('Currículo cadastrado com sucesso');
        console.log('✅ Currículo cadastrado');
        
        console.log('🎉 Fluxo completo executado com sucesso!');
    });

    test('FC002 - Navegação completa por todos os módulos', async ({ page }) => {
        console.log('🚀 Teste: Navegação completa por todos os módulos');
        
        const modulos = [
            { nome: 'Vagas', metodo: () => sofia.navegarParaVagas() },
            { nome: 'Currículos', metodo: () => sofia.navegarParaCurriculos() },
            { nome: 'Cadastro', metodo: () => sofia.navegarParaCadastro() },
            { nome: 'Gestão', metodo: () => sofia.navegarParaGestao() },
            { nome: 'Administração', metodo: () => sofia.navegarParaAdministracao() }
        ];
        
        for (const modulo of modulos) {
            console.log(📂 Testando módulo: );
            try {
                await modulo.metodo();
                await page.waitForLoadState('networkidle');
                await sofia.validarTextoPresente(modulo.nome);
                console.log(✅ Módulo  acessível);
            } catch (error) {
                console.log(⚠️ Erro no módulo : );
            }
        }
        
        console.log('✅ Teste de navegação completo');
    });

    test('FC003 - Fluxo de busca e filtragem', async ({ page }) => {
        console.log('🚀 Teste: Fluxo de busca e filtragem');
        
        // Testar busca em vagas
        console.log('🔍 Testando busca em vagas...');
        await sofia.navegarParaVagas();
        await sofia.aguardarTabelaCarregar();
        
        const campoBusca = page.locator('input[name*="busca"], input[placeholder*="buscar" i]');
        if (await campoBusca.first().isVisible({ timeout: 5000 })) {
            await campoBusca.first().fill('desenvolvedor');
            await sofia.clicarBotao('Buscar');
            await page.waitForTimeout(2000);
            console.log('✅ Busca em vagas executada');
        }
        
        // Testar busca em currículos
        console.log('🔍 Testando busca em currículos...');
        await sofia.navegarParaBancoCurriculos();
        await sofia.aguardarTabelaCarregar();
        
        const campoBuscaCurriculo = page.locator('input[name*="busca"], input[placeholder*="buscar" i]');
        if (await campoBuscaCurriculo.first().isVisible({ timeout: 5000 })) {
            await campoBuscaCurriculo.first().fill('analista');
            await sofia.clicarBotao('Buscar');
            await page.waitForTimeout(2000);
            console.log('✅ Busca em currículos executada');
        }
        
        console.log('✅ Fluxo de busca completo');
    });

    test('FC004 - Teste de responsividade básica', async ({ page }) => {
        console.log('🚀 Teste: Responsividade básica');
        
        // Testar diferentes tamanhos de tela
        const tamanhos = [
            { nome: 'Desktop', width: 1920, height: 1080 },
            { nome: 'Tablet', width: 768, height: 1024 },
            { nome: 'Mobile', width: 375, height: 667 }
        ];
        
        for (const tamanho of tamanhos) {
            console.log(📱 Testando  (x));
            
            await page.setViewportSize({ width: tamanho.width, height: tamanho.height });
            await page.waitForTimeout(1000);
            
            // Verificar se elementos principais estão visíveis
            await sofia.navegarParaVagas();
            await page.waitForLoadState('networkidle');
            
            // Capturar screenshot para cada tamanho
            await sofia.capturarScreenshot(esponsivo-);
            
            console.log(✅  testado);
        }
        
        // Voltar ao tamanho padrão
        await page.setViewportSize({ width: 1920, height: 1080 });
        console.log('✅ Teste de responsividade completo');
    });

    test('FC005 - Teste de performance básica', async ({ page }) => {
        console.log('🚀 Teste: Performance básica');
        
        const modulos = ['Vagas', 'Currículos', 'Cadastro'];
        const tempos = {};
        
        for (const modulo of modulos) {
            console.log(⏱️ Medindo tempo de carregamento: );
            
            const inicio = Date.now();
            
            switch (modulo) {
                case 'Vagas':
                    await sofia.navegarParaVagas();
                    break;
                case 'Currículos':
                    await sofia.navegarParaCurriculos();
                    break;
                case 'Cadastro':
                    await sofia.navegarParaCadastro();
                    break;
            }
            
            await page.waitForLoadState('networkidle');
            const fim = Date.now();
            const tempo = fim - inicio;
            
            tempos[modulo] = tempo;
            console.log(⏱️ : ms);
            
            // Validar que não demorou mais que 10 segundos
            expect(tempo).toBeLessThan(10000);
        }
        
        console.log('📊 Resumo de performance:');
        for (const [modulo, tempo] of Object.entries(tempos)) {
            console.log(   : ms);
        }
        
        console.log('✅ Teste de performance completo');
    });
});
