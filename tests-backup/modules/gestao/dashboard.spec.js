const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Dashboard - Sistema SOFIA', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('DB001 - Verificar carregamento do dashboard', async ({ page }) => {
        console.log('🚀 Teste: Carregamento dashboard');
        
        await sofia.navegarParaGestao();
        await sofia.clicarSubmenu('Dashboard');
        
        // Verificar elementos do dashboard
        const widgets = page.locator('.widget, .card, .dashboard-item');
        const totalWidgets = await widgets.count();
        
        expect(totalWidgets).toBeGreaterThan(0);
        console.log(`✅ Dashboard com  widgets`);
    });

    test('DB002 - Verificar estatísticas principais', async ({ page }) => {
        console.log('🚀 Teste: Estatísticas principais');
        
        await sofia.navegarParaGestao();
        await sofia.clicarSubmenu('Dashboard');
        
        // Verificar números/estatísticas
        const estatisticas = [
            'Total de Vagas',
            'Total de Currículos', 
            'Candidatos Ativos',
            'Vagas Abertas'
        ];
        
        for (const stat of estatisticas) {
            const elemento = page.locator(	ext*="");
            if (await elemento.isVisible({ timeout: 5000 })) {
                console.log(`✅ Estatística encontrada: `);
            }
        }
    });

    test('DB003 - Verificar gráficos do dashboard', async ({ page }) => {
        console.log('🚀 Teste: Gráficos dashboard');
        
        await sofia.navegarParaGestao();
        await sofia.clicarSubmenu('Dashboard');
        
        // Verificar presença de gráficos
        const graficos = page.locator('canvas, .chart, .graph');
        const totalGraficos = await graficos.count();
        
        if (totalGraficos > 0) {
            console.log(`✅  gráficos encontrados`);
        } else {
            console.log('ℹ️ Nenhum gráfico encontrado');
        }
    });
});

