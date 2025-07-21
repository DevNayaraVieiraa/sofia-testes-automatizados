// tests/debug-login.spec.js
const { test, expect } = require('@playwright/test');

test('DEBUG - Analisar tela de login', async ({ page }) => {
    console.log('🔍 Acessando Sofia para debug...');
    
    await page.goto('https://dev-sofia.cloud.gpnet.com.br/home.html?#');
    await page.waitForLoadState('networkidle');
    
    // Capturar screenshot
    await page.screenshot({ path: 'debug-login.png', fullPage: true });
    
    // Listar todos os inputs
    const inputs = await page.locator('input').all();
    console.log(`📝 Encontrados ${inputs.length} inputs:`);
    
    for (let i = 0; i < inputs.length; i++) {
        const input = inputs[i];
        const type = await input.getAttribute('type');
        const name = await input.getAttribute('name');
        const id = await input.getAttribute('id');
        const placeholder = await input.getAttribute('placeholder');
        console.log(`  Input ${i}: type="${type}", name="${name}", id="${id}", placeholder="${placeholder}"`);
    }
    
    // Listar todos os botões
    const buttons = await page.locator('button').all();
    console.log(`🔲 Encontrados ${buttons.length} botões:`);
    
    for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i];
        const text = await button.textContent();
        const type = await button.getAttribute('type');
        const className = await button.getAttribute('class');
        console.log(`  Botão ${i}: text="${text}", type="${type}", class="${className}"`);
    }
    
    // Verificar se já está logado
    const isLoggedIn = await page.locator('text="Sair", text="Logout", text="Perfil"').first().isVisible().catch(() => false);
    console.log(`🔐 Já está logado? ${isLoggedIn}`);
    
    await page.waitForTimeout(5000); // Pausa para análise manual
});
