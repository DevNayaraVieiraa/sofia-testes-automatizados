const { test } = require('@playwright/test');

test('Login SOFIA - Teste Simples', async ({ page }) => {
    console.log('🔐 Iniciando teste de login...');
    
    // Ir para o site
    await page.goto('https://dev-sofia.cloud.gpnet.com.br');
    await page.waitForTimeout(3000);
    
    // Fazer login com suas credenciais
    await page.fill('input[type="email"]', 'nayara.vieira@gpnet.com.br');
    await page.fill('input[type="password"]', 'Ujvitaqe1!');
    await page.click('button[type="submit"]');
    
    // Aguardar resposta
    await page.waitForTimeout(5000);
    
    // Capturar screenshot
    await page.screenshot({ path: 'login-resultado.png', fullPage: true });
    
    console.log('🌐 URL atual:', page.url());
    
    // Verificar se deu erro
    const temErro = await page.locator('text="Login ou senha incorretos"').isVisible().catch(() => false);
    console.log(temErro ? '❌ Login falhou' : '✅ Login funcionou!');
    
    if (!temErro) {
        // Procurar menus
        console.log('🔍 Procurando menus...');
        const links = await page.locator('a').all();
        
        for (let i = 0; i < Math.min(links.length, 10); i++) {
            const texto = await links[i].textContent();
            if (texto && texto.trim()) {
                console.log(`📋 Menu: "${texto.trim()}"`);
            }
        }
    }
});
