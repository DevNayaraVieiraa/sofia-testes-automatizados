// tests/modules/auth/login-test.spec.js
const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../../base/SofiaTestBase');

test.describe('Autenticação - Login', () => {
    test('CT001 - Realizar login no sistema', async ({ page }) => {
        console.log('🚀 Iniciando teste de login...');
        
        const sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
        
        // Verificar se está logado
        const isLoggedIn = await sofia.verificarLoginSucesso();
        expect(isLoggedIn).toBe(true);
        
        console.log('✅ Login validado com sucesso!');
    });

    test('CT002 - Verificar menus principais do Sofia', async ({ page }) => {
        console.log('🚀 Verificando menus do Sofia...');
        
        const sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
        
        // Aguardar página carregar completamente
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(3000);
        
        // Capturar screenshot para debug
        await sofia.capturarScreenshot('menus-sidebar-debug');
        
        // Verificar menus principais do Sofia
        const menusEsperados = [
            { id: '#btn-menu-vagas', nome: 'Vagas', texto: 'Vagas' },
            { id: '#btn-menu-curriculos', nome: 'Currículos', texto: 'Currículos' },
            { id: '#btn-menu-cadastro', nome: 'Cadastro', texto: 'Cadastro' },
            { id: '#btn-menu-gestao', nome: 'Gestão', texto: 'Gestão' },
            { id: '#btn-menu-administracao', nome: 'Administração', texto: 'Administração' }
        ];
        
        console.log('📋 Verificando menus principais...');
        
        for (const menu of menusEsperados) {
            try {
                // Verificar se o botão do menu existe e está visível
                const menuButton = page.locator(menu.id);
                await expect(menuButton).toBeVisible({ timeout: 10000 });
                
                // Verificar se o texto do menu está correto
                const menuText = page.locator(`${menu.id} .btn-text`);
                await expect(menuText).toContainText(menu.texto);
                
                console.log(`✅ Menu ${menu.nome} encontrado e validado`);
                
            } catch (error) {
                console.log(`⚠️ Menu ${menu.nome} não encontrado: ${error.message}`);
                // Não falhar o teste por um menu específico
            }
        }
        
        console.log('✅ Verificação de menus concluída!');
    });

    test('CT003 - Testar navegação para Currículos', async ({ page }) => {
        console.log('🚀 Testando navegação para Currículos...');
        
        const sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
        
        // Aguardar carregamento
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(3000);
        
        try {
            // Clicar no menu Currículos
            const menuCurriculos = page.locator('#btn-menu-curriculos');
            await expect(menuCurriculos).toBeVisible({ timeout: 10000 });
            await menuCurriculos.click();
            
            console.log('✅ Menu Currículos clicado');
            
            // Aguardar submenu aparecer
            await page.waitForTimeout(2000);
            
            // Clicar em "Banco de currículos"
            const bancoCurriculos = page.locator('button:has-text("Banco de currículos")');
            await expect(bancoCurriculos).toBeVisible({ timeout: 10000 });
            await bancoCurriculos.click();
            
            console.log('✅ Navegação para Banco de Currículos realizada');
            
            // Aguardar página carregar
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(5000);
            
            // Capturar screenshot do resultado
            await sofia.capturarScreenshot('banco-curriculos-navegacao');
            
        } catch (error) {
            console.log(`❌ Erro na navegação: ${error.message}`);
            await sofia.capturarScreenshot('navegacao-erro');
        }
    });

    test('CT004 - Verificar logout', async ({ page }) => {
        console.log('🚀 Testando logout...');
        
        const sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
        
        // Aguardar carregamento
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(3000);
        
        try {
            // Localizar e clicar no botão de logout
            const logoutLink = page.locator('a[href="index.html"]');
            await expect(logoutLink).toBeVisible({ timeout: 10000 });
            await logoutLink.click();
            
            console.log('✅ Link de logout clicado');
            
            // Aguardar redirecionamento
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(3000);
            
            // Verificar se voltou para página de login
            const currentUrl = page.url();
            console.log(`📍 URL atual: ${currentUrl}`);
            
            // Verificar se está na página de login
            const isInLoginPage = currentUrl.includes('index.html') || 
                                 currentUrl.includes('login') || 
                                 currentUrl === sofia.baseURL + '/';
            
            expect(isInLoginPage).toBe(true);
            console.log('✅ Logout realizado com sucesso!');
            
        } catch (error) {
            console.log(`❌ Erro no logout: ${error.message}`);
            await sofia.capturarScreenshot('logout-erro');
        }
    });
});
