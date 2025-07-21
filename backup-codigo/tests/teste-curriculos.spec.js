const { test } = require('@playwright/test');

test('Teste Modulo Curriculos', async ({ page }) => {
    console.log('TESTANDO MODULO CURRICULOS...');
    
    // Login
    await page.goto('https://dev-sofia.cloud.gpnet.com.br');
    await page.fill('input[type="email"]', 'nayara.vieira@gpnet.com.br');
    await page.fill('input[type="password"]', 'Ujvitaqe1!');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(3000);
    
    console.log('Clicando em Curriculos...');
    await page.click('text="Currículos"');
    await page.waitForTimeout(3000);
    
    await page.screenshot({ path: 'modulo-curriculos.png', fullPage: true });
    
    // Verificar se carregou a página de currículos
    const url = page.url();
    console.log('URL do modulo curriculos:', url);
    
    // Procurar botões e funcionalidades
    const botoes = await page.locator('button, a[href*="curriculo"]').all();
    console.log('Total de botoes encontrados:', botoes.length);
    
    for (let i = 0; i < Math.min(botoes.length, 10); i++) {
        const texto = await botoes[i].textContent();
        if (texto && texto.trim()) {
            console.log('Botao', i+1, ':', texto.trim());
        }
    }
});
