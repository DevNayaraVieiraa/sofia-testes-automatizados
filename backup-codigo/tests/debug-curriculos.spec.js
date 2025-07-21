const { test } = require('@playwright/test');

test('Debug - Investigar Curriculos', async ({ page }) => {
    console.log('INVESTIGANDO PROBLEMA DOS CURRICULOS...');
    
    // Login
    await page.goto('https://dev-sofia.cloud.gpnet.com.br');
    await page.fill('input[type="email"]', 'nayara.vieira@gpnet.com.br');
    await page.fill('input[type="password"]', 'Ujvitaqe1!');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(3000);
    
    console.log('Procurando todos os links relacionados a curriculos...');
    
    // Procurar diferentes variações do link de currículos
    const linksCurriculos = await page.locator('a, button').all();
    
    for (let i = 0; i < linksCurriculos.length; i++) {
        const texto = await linksCurriculos[i].textContent();
        const href = await linksCurriculos[i].getAttribute('href').catch(() => null);
        const onclick = await linksCurriculos[i].getAttribute('onclick').catch(() => null);
        
        if (texto && (texto.includes('Currículos') || texto.includes('curriculo') || texto.includes('Banco'))) {
            console.log('LINK ENCONTRADO:');
            console.log('  Texto:', texto.trim());
            console.log('  Href:', href);
            console.log('  OnClick:', onclick);
            console.log('  ---');
        }
    }
    
    // Tentar diferentes formas de clicar
    console.log('Tentando clicar em "Banco de curriculos"...');
    try {
        await page.click('text="Banco de currículos"');
        await page.waitForTimeout(3000);
        console.log('URL apos clicar em Banco:', page.url());
    } catch (e) {
        console.log('Erro ao clicar em Banco:', e.message);
    }
    
    await page.screenshot({ path: 'debug-curriculos.png', fullPage: true });
});
