const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('./base/SofiaTestBase');

test('DEBUG - Analisar tela de edicao de curriculo', async ({ page }) => {
    const sofia = new SofiaTestBase(page);
    await sofia.realizarLogin();
    await sofia.navegarParaEdicaoCurriculo();
    
    console.log('Analisando tela de edicao...');
    
    await page.screenshot({ path: 'debug-edicao.png', fullPage: true });
    
    const inputs = await page.locator('input').all();
    console.log('Encontrados ' + inputs.length + ' inputs na tela:');
    
    for (let i = 0; i < inputs.length; i++) {
        const input = inputs[i];
        const type = await input.getAttribute('type');
        const name = await input.getAttribute('name');
        const id = await input.getAttribute('id');
        const placeholder = await input.getAttribute('placeholder');
        const isVisible = await input.isVisible();
        
        console.log('Input ' + i + ': type=' + type + ', name=' + name + ', id=' + id + ', placeholder=' + placeholder + ', visible=' + isVisible);
    }
    
    console.log('Procurando campos de telefone:');
    const telefoneSelectors = [
        'input[name*="telefone"]',
        'input[name*="phone"]',
        'input[id*="telefone"]',
        'input[placeholder*="telefone"]'
    ];
    
    for (const selector of telefoneSelectors) {
        const found = await page.locator(selector).count();
        if (found > 0) {
            console.log('Encontrado: ' + selector + ' (' + found + ' elementos)');
        }
    }
    
    console.log('Procurando campos de email:');
    const emailSelectors = [
        'input[name*="email"]',
        'input[id*="email"]',
        'input[placeholder*="email"]'
    ];
    
    for (const selector of emailSelectors) {
        const found = await page.locator(selector).count();
        if (found > 0) {
            console.log('Encontrado: ' + selector + ' (' + found + ' elementos)');
        }
    }
    
    await page.waitForTimeout(10000);
});
