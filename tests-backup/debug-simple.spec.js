const { test } = require('@playwright/test');

test('Debug simples - Ver página após login', async ({ page }) => {
    // Ir direto para a página
    await page.goto('https://dev-sofia.cloud.gpnet.com.br');
    
    // Fazer login manual
    await page.fill('input[type="email"]', 'nayara.silva@gpnet.com.br');
    await page.fill('input[type="password"]', 'Gpnet@2024');
    await page.click('button[type="submit"]');
    
    // Aguardar e capturar
    await page.waitForTimeout(10000);
    
    console.log('URL atual:', page.url());
    console.log('Título:', await page.title());
    
    await page.screenshot({ path: 'debug-login-simple.png', fullPage: true });
    
    // Imprimir HTML
    const html = await page.content();
    console.log('HTML length:', html.length);
    console.log('HTML preview:', html.substring(0, 500));
});
