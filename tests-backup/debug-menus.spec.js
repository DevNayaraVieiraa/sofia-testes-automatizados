const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../base/SofiaTestBase');

test.describe('Debug - Investigar DOM', () => {
    test('Debug - Ver elementos após login', async ({ page }) => {
        console.log('🔍 Investigando DOM após login...');
        
        const sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
        
        // Aguardar carregamento completo
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(5000);
        
        console.log('📄 URL atual:', page.url());
        
        // Procurar por todos os botões
        const botoes = await page.locator('button').all();
        console.log(`🔘 Total de botões: ${botoes.length}`);
        
        // Procurar por todos os links
        const links = await page.locator('a').all();
        console.log(`🔗 Total de links: ${links.length}`);
        
        // Procurar especificamente por elementos de menu
        const menuElements = await page.locator('[class*="menu"], [class*="nav"], [id*="menu"], [id*="nav"]').all();
        console.log(`📋 Elementos de menu: ${menuElements.length}`);
        
        // Screenshot para debug
        await page.screenshot({ path: 'debug-after-login.png', fullPage: true });
        console.log('📸 Screenshot salvo como debug-after-login.png');
        
        // Aguardar um pouco mais para elementos dinâmicos
        await page.waitForTimeout(10000);
        
        // Segundo screenshot
        await page.screenshot({ path: 'debug-after-wait.png', fullPage: true });
        console.log('📸 Segundo screenshot salvo como debug-after-wait.png');
    });
});
