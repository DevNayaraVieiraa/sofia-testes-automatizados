// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('HU #4406: Melhorias ao editar Currículo', () => {
    test.beforeEach(async ({ page }) => {
        // Configurações de timeout mais robustas
        page.setDefaultTimeout(30000);
        page.setDefaultNavigationTimeout(60000);
        
        try {
            console.log('1. Navegando para página de login...');
            await page.goto('https://dev-sofia.cloud.gpnet.com.br/', { 
                waitUntil: 'networkidle',
                timeout: 60000 
            });

            console.log('2. Preenchendo credenciais...');
            await page.fill('input[type="email"]', 'nayara.vieira@gpnet.com.br');
            await page.fill('input[type="password"]', 'Ujvitaqe1!');

            console.log('3. Fazendo login...');
            await Promise.all([
                page.waitForURL('**/home.html*', { timeout: 30000 }),
                page.click('button:has-text("Acessar o sistema")')
            ]);

            console.log('4. Aguardando carregamento da home...');
            await page.waitForLoadState('networkidle');
            
            console.log('5. Navegando para Currículos...');
            // Aguardar o menu lateral carregar
            await page.waitForSelector('nav, .sidebar, [class*="menu"]', { timeout: 20000 });
            
            // Tentar diferentes seletores para o menu de currículos
            const curriculosSelectors = [
                'text="Currículos"',
                '[data-menu="curriculos"]',
                'a[href*="curriculos"]',
                'button:has-text("Currículos")',
                '.menu-item:has-text("Currículos")'
            ];
            
            let curriculosFound = false;
            for (const selector of curriculosSelectors) {
                try {
                    const element = page.locator(selector);
                    if (await element.isVisible({ timeout: 5000 })) {
                        console.log(`Encontrado menu Currículos com seletor: ${selector}`);
                        await element.click();
                        curriculosFound = true;
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            if (!curriculosFound) {
                // Fallback: tentar clicar no ícone do menu hambúrguer primeiro
                try {
                    await page.click('button[class*="menu"], .menu-toggle, [data-toggle="sidebar"]');
                    await page.waitForTimeout(1000);
                } catch (e) {
                    console.log('Menu hambúrguer não encontrado');
                }
                
                // Tentar novamente
                for (const selector of curriculosSelectors) {
                    try {
                        await page.click(selector);
                        curriculosFound = true;
                        break;
                    } catch (e) {
                        continue;
                    }
                }
            }
            
            if (!curriculosFound) {
                throw new Error('Não foi possível encontrar o menu Currículos');
            }

            console.log('6. Clicando em Banco de currículos...');
            // Aguardar submenu aparecer e clicar
            await page.waitForTimeout(500);
            const bancoSelectors = [
                'text="Banco de currículos"',
                'a[href*="banco-curriculos"]',
                'button:has-text("Banco de currículos")'
            ];
            
            let bancoFound = false;
            for (const selector of bancoSelectors) {
                try {
                    await page.click(selector);
                    bancoFound = true;
                    break;
                } catch (e) {
                    continue;
                }
            }
            
            if (!bancoFound) {
                throw new Error('Não foi possível encontrar "Banco de currículos"');
            }

            console.log('7. Aguardando página carregar...');
            await page.waitForURL('**/curriculos/**', { timeout: 30000 });
            await page.waitForLoadState('networkidle');
            
            // Verificar se chegou na página correta
            await expect(page.locator('h1:has-text("Banco de currículos"), .page-title:has-text("Banco")')).toBeVisible({ timeout: 20000 });
            
            console.log('Setup concluído com sucesso!');
            
        } catch (error) {
            console.error('Erro no beforeEach:', error);
            
            // Debug: capturar screenshot e HTML para análise
            await page.screenshot({ path: `debug-error-${Date.now()}.png`, fullPage: true });
            const html = await page.content();
            require('fs').writeFileSync(`debug-error-${Date.now()}.html`, html);
            
            throw error;
        }
    });

    test('Deve exportar PDF do currículo', async ({ page }) => {
        try {
            console.log('Iniciando teste de exportação de PDF...');
            
            // 1. Encontrar primeira linha da tabela
            await page.waitForSelector('table tbody tr', { timeout: 20000 });
            
            // 2. Procurar pelo ícone de PDF na primeira linha
            const pdfSelectors = [
                'tbody tr:first-child [title*="PDF"], [title*="pdf"]',
                'tbody tr:first-child .btn-pdf, .icon-pdf',
                'tbody tr:first-child a[href*="pdf"]',
                'tbody tr:first-child [data-action="pdf"]'
            ];
            
            let pdfButton = null;
            for (const selector of pdfSelectors) {
                try {
                    const element = page.locator(selector);
                    if (await element.isVisible({ timeout: 5000 })) {
                        pdfButton = element;
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            if (!pdfButton) {
                // Fallback: procurar por qualquer ícone na linha que pareça ser PDF
                const firstRow = page.locator('tbody tr:first-child');
                const icons = firstRow.locator('i, .icon, [class*="fa-"], svg');
                const iconCount = await icons.count();
                
                console.log(`Encontrados ${iconCount} ícones na primeira linha`);
                
                // Tentar clicar no ícone que provavelmente é PDF (geralmente um dos últimos)
                for (let i = iconCount - 1; i >= 0; i--) {
                    try {
                        const icon = icons.nth(i);
                        const parent = icon.locator('..');
                        
                        // Verificar se o ícone ou parent tem classes relacionadas a PDF
                        const classes = await parent.getAttribute('class') || '';
                        const title = await parent.getAttribute('title') || '';
                        
                        if (classes.includes('pdf') || title.toLowerCase().includes('pdf') || 
                            classes.includes('download') || title.toLowerCase().includes('export')) {
                            pdfButton = parent;
                            break;
                        }
                    } catch (e) {
                        continue;
                    }
                }
            }
            
            if (!pdfButton) {
                throw new Error('Botão de exportar PDF não encontrado');
            }
            
            console.log('Botão PDF encontrado, clicando...');
            
            // 3. Configurar listener para download antes de clicar
            const downloadPromise = page.waitForEvent('download', { timeout: 30000 });
            
            // 4. Clicar no botão PDF
            await pdfButton.click();
            
            // 5. Aguardar e verificar download
            const download = await downloadPromise;
            
            console.log('Download iniciado:', download.suggestedFilename());
            
            // Verificar se é um PDF
            expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
            
            // Salvar o arquivo para verificação
            const path = `downloads/teste-${Date.now()}.pdf`;
            await download.saveAs(path);
            
            console.log(`PDF salvo em: ${path}`);
            
            // Verificar se o arquivo foi criado e tem tamanho > 0
            const fs = require('fs');
            const stats = fs.statSync(path);
            expect(stats.size).toBeGreaterThan(0);
            
            console.log('Teste de exportação de PDF concluído com sucesso!');
            
        } catch (error) {
            console.error('Erro no teste de PDF:', error);
            await page.screenshot({ path: `error-pdf-test-${Date.now()}.png`, fullPage: true });
            throw error;
        }
    });

    test('Deve exibir erro ao tentar salvar sem Telefone e E-mail', async ({ page }) => {
        // Implementar teste de validação
        console.log('Implementar teste de validação...');
    });
});