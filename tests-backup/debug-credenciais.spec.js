const { test } = require('@playwright/test');

test('Debug - Testar diferentes credenciais', async ({ page }) => {
    await page.goto('https://dev-sofia.cloud.gpnet.com.br');
    
    // Testar credencial 1
    console.log('🔐 Testando credencial 1...');
    await page.fill('input[type="email"]', 'nayara.silva@gpnet.com.br');
    await page.fill('input[type="password"]', 'Gpnet@2024');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(3000);
    
    // Verificar se deu erro
    const erro1 = await page.locator('text="Login ou senha incorretos"').isVisible().catch(() => false);
    console.log('❌ Erro credencial 1:', erro1);
    
    if (erro1) {
        // Limpar e testar credencial 2
        await page.reload();
        await page.waitForTimeout(2000);
        
        console.log('🔐 Testando credencial 2...');
        await page.fill('input[type="email"]', 'nayara.vieira@gpnet.com.br');
        await page.fill('input[type="password"]', 'Gpnet@2024');
        await page.click('button[type="submit"]');
        await page.waitForTimeout(3000);
        
        const erro2 = await page.locator('text="Login ou senha incorretos"').isVisible().catch(() => false);
        console.log('❌ Erro credencial 2:', erro2);
        
        if (erro2) {
            // Testar credencial 3
            await page.reload();
            await page.waitForTimeout(2000);
            
            console.log('🔐 Testando credencial 3...');
            await page.fill('input[type="email"]', 'admin@gpnet.com.br');
            await page.fill('input[type="password"]', 'admin123');
            await page.click('button[type="submit"]');
            await page.waitForTimeout(3000);
        }
    }
    
    // Screenshot final
    await page.screenshot({ path: 'debug-credenciais-final.png', fullPage: true });
    
    // Verificar URL atual
    console.log('🌐 URL final:', page.url());
    console.log('📄 Título:', await page.title());
});
