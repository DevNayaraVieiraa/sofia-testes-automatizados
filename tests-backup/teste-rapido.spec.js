const { test } = require('@playwright/test');

test('Teste rápido - Login com credenciais corretas', async ({ page }) => {
    console.log('🔐 Testando login com credenciais corretas...');
    
    await page.goto('https://dev-sofia.cloud.gpnet.com.br');
    await page.waitForTimeout(3000);
    
    // Preencher com as credenciais corretas
    await page.fill('input[type="email"]', 'nayara.vieira@gpnet.com.br');
    await page.fill('input[type="password"]', 'Ujvitaqe1!');
    await page.click('button[type="submit"]');
    
    // Aguardar resposta
    await page.waitForTimeout(5000);
    
    // Capturar resultado
    await page.screenshot({ path: 'teste-rapido-resultado.png', fullPage: true });
    
    console.log('🌐 URL após login:', page.url());
    
    // Verificar se há erro
    const temErro = await page.locator('text="Login ou senha incorretos"').isVisible().catch(() => false);
    console.log('❌ Tem erro de login:', temErro);
    
    if (!temErro) {
        console.log('✅ LOGIN FUNCIONOU! Vamos procurar menus...');
        
        // Aguardar um pouco mais para carregar
        await page.waitForTimeout(5000);
        
        // Procurar por menus
        const menus = await page.locator('a, button').all();
        console.log(`🔗 Total de links/botões encontrados: ${menus.length}`);
        
        // Listar alguns textos
        for (let i = 0; i < Math.min(menus.length, 15); i++) {
            const texto = await menus[i].textContent();
            if (texto && texto.trim()) {
                console.log(`Menu ${i}: "${texto.trim()}"`);
            }
        }
        
        // Screenshot após login bem-sucedido
        await page.screenshot({ path: 'login-sucesso.png', fullPage: true });
        
        // Procurar especificamente por "Currículos"
        const menuCurriculos = await page.locator('text="Currículos"').isVisible().catch(() => false);
        console.log('📋 Menu Currículos encontrado:', menuCurriculos);
        
        if (menuCurriculos) {
            await page.click('text="Currículos"');
            await page.waitForTimeout(3000);
            await page.screenshot({ path: 'pagina-curriculos.png', fullPage: true });
            console.log('✅ Navegou para página de Currículos!');
        }
    }
});
