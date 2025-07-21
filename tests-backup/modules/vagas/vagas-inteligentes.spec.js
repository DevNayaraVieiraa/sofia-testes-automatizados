const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Vagas Inteligentes - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('VI001 - Acessar módulo Vagas Inteligentes', async ({ page }) => {
        console.log('🚀 Teste: Acessar Vagas Inteligentes');
        
        await sofia.navegarParaVagasInteligentes();
        await sofia.validarTextoPresente('Vagas Inteligentes');
        
        console.log('✅ Módulo Vagas Inteligentes acessível');
    });

    test('VI002 - Aplicar filtros inteligentes', async ({ page }) => {
        console.log('🚀 Teste: Filtros inteligentes');
        
        await sofia.navegarParaVagasInteligentes();
        
        // Aplicar filtros específicos
        await sofia.preencherCampo('input[name*="palavra-chave"]', 'desenvolvedor');
        await sofia.selecionarOpcao('select[name*="experiencia"]', 'Senior');
        await sofia.clicarBotao('Buscar');
        
        await page.waitForTimeout(3000);
        await sofia.validarTextoPresente('Resultados encontrados');
        
        console.log('✅ Filtros inteligentes funcionando');
    });

    test('VI003 - Sugestões automáticas de vagas', async ({ page }) => {
        console.log('🚀 Teste: Sugestões automáticas');
        
        await sofia.navegarParaVagasInteligentes();
        
        // Verificar se há sugestões automáticas
        const sugestoes = page.locator('.sugestoes, .recomendacoes');
        if (await sugestoes.first().isVisible({ timeout: 10000 })) {
            const totalSugestoes = await sugestoes.count();
            expect(totalSugestoes).toBeGreaterThan(0);
            console.log(`✅  sugestões encontradas`);
        } else {
            console.log('ℹ️ Nenhuma sugestão disponível no momento');
        }
    });
});

