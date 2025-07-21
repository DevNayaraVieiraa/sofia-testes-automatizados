const { test } = require('@playwright/test');

test('Login SOFIA - Teste Final', async ({ page }) => {
    console.log('INICIANDO TESTE DE LOGIN SOFIA...');
    
    await page.goto('https://dev-sofia.cloud.gpnet.com.br');
    await page.waitForTimeout(3000);
    
    console.log('Preenchendo email: nayara.vieira@gpnet.com.br');
    await page.fill('input[type="email"]', 'nayara.vieira@gpnet.com.br');
    
    console.log('Preenchendo senha...');
    await page.fill('input[type="password"]', 'Ujvitaqe1!');
    
    console.log('Clicando no botao de login...');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(5000);
    
    await page.screenshot({ path: 'RESULTADO-LOGIN-FINAL.png', fullPage: true });
    
    const url = page.url();
    console.log('URL apos login:', url);
    
    const temErro = await page.locator('text="Login ou senha incorretos"').isVisible().catch(() => false);
    
    if (temErro) {
        console.log('LOGIN FALHOU!');
    } else {
        console.log('LOGIN FUNCIONOU! Procurando menus...');
        
        const menus = await page.locator('a, button, [role="menuitem"]').all();
        console.log('Total de elementos encontrados:', menus.length);
        
        for (let i = 0; i < Math.min(menus.length, 15); i++) {
            const texto = await menus[i].textContent();
            if (texto && texto.trim() && texto.trim().length > 2) {
                console.log('Item', i+1, ':', texto.trim());
            }
        }
        
        const curriculos = await page.locator('text="Curriculos"').isVisible().catch(() => false);
        console.log('Menu Curriculos encontrado:', curriculos);
    }
});
