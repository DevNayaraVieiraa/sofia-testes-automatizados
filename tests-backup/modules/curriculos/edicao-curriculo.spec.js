// tests/modules/curriculos/edicao-curriculo.spec.js
const { test, expect } = require('@playwright/test');
const { SofiaTestBase } = require('../../base/SofiaTestBase');

test.describe('Currículos - Edição e Melhorias', () => {
    let sofia;

    test.beforeEach(async ({ page }) => {
        sofia = new SofiaTestBase(page);
        await sofia.realizarLogin();
    });

    test('CT001 - Validar campos Telefone e E-mail como obrigatórios', async ({ page }) => {
        console.log('🚀 Iniciando validação de campos obrigatórios...');

        // Navegar para banco de currículos
        await sofia.navegarParaBancoCurriculos();
        
        // Aguardar carregamento da tabela
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(3000);

        // Clicar no ícone de edição do primeiro currículo
        console.log('✏️ Procurando ícone de edição...');
        
        // Aguardar que a tabela carregue
        await page.waitForSelector('table', { timeout: 10000 });
        
        // Procurar pelo ícone de edição na primeira linha
        const editButton = await page.locator('a[title="Editar Currículo"], .icon-alterar, a[onclick*="editarCurriculo"]').first();
        
        if (await editButton.count() === 0) {
            console.log('⚠️ Ícone de edição não encontrado, tentando outros seletores...');
            
            // Tentar outros possíveis seletores baseados na imagem
            const possibleSelectors = [
                'a[href*="curriculos/editar"]',
                'a[href*="editar-curriculo"]',
                '.icons a[title*="Editar"]',
                'td.icons a:first-child',
                'a[onclick*="carregarCurriculo"]'
            ];
            
            for (const selector of possibleSelectors) {
                const element = await page.locator(selector).first();
                if (await element.count() > 0) {
                    console.log(`✅ Encontrado seletor: ${selector}`);
                    await element.click();
                    break;
                }
            }
        } else {
            console.log('✅ Ícone de edição encontrado');
            await editButton.click();
        }

        // Aguardar carregamento da tela de edição
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(5000);

        console.log('✅ Tela de edição carregada');

        // Procurar pelos campos de telefone e email
        console.log('🔍 Procurando campos de telefone e email...');
        
        // Aguardar que os campos apareçam
        await page.waitForTimeout(3000);

        // Múltiplos seletores para telefone
        const telefoneSelectors = [
            'input[name*="telefone"]',
            'input[id*="telefone"]',
            'input[placeholder*="telefone"]',
            'input[placeholder*="Telefone"]',
            'input[type="tel"]',
            'input[name*="phone"]',
            'input[id*="phone"]'
        ];

        // Múltiplos seletores para email
        const emailSelectors = [
            'input[name*="email"]',
            'input[id*="email"]',
            'input[placeholder*="email"]',
            'input[placeholder*="E-mail"]',
            'input[type="email"]',
            'input[name*="mail"]'
        ];

        let telefoneField = null;
        let emailField = null;

        // Procurar campo de telefone
        for (const selector of telefoneSelectors) {
            const field = page.locator(selector).first();
            if (await field.count() > 0) {
                telefoneField = field;
                console.log(`✅ Campo telefone encontrado: ${selector}`);
                break;
            }
        }

        // Procurar campo de email
        for (const selector of emailSelectors) {
            const field = page.locator(selector).first();
            if (await field.count() > 0) {
                emailField = field;
                console.log(`✅ Campo email encontrado: ${selector}`);
                break;
            }
        }

        // Se não encontrou os campos, pode estar em abas
        if (!telefoneField || !emailField) {
            console.log('⚠️ Campos não encontrados, verificando abas...');
            
            // Procurar por abas
            const tabs = await page.locator('a[href*="#"], .nav-tabs a, .tab-item, button[role="tab"]').all();
            
            for (let i = 0; i < tabs.length; i++) {
                try {
                    console.log(`🔄 Tentando aba ${i + 1}...`);
                    await tabs[i].click();
                    await page.waitForTimeout(2000);
                    
                    // Tentar encontrar os campos novamente
                    if (!telefoneField) {
                        for (const selector of telefoneSelectors) {
                            const field = page.locator(selector).first();
                            if (await field.count() > 0) {
                                telefoneField = field;
                                console.log(`✅ Campo telefone encontrado na aba ${i + 1}: ${selector}`);
                                break;
                            }
                        }
                    }
                    
                    if (!emailField) {
                        for (const selector of emailSelectors) {
                            const field = page.locator(selector).first();
                            if (await field.count() > 0) {
                                emailField = field;
                                console.log(`✅ Campo email encontrado na aba ${i + 1}: ${selector}`);
                                break;
                            }
                        }
                    }
                    
                    if (telefoneField && emailField) break;
                } catch (error) {
                    console.log(`⚠️ Erro ao clicar na aba ${i + 1}: ${error.message}`);
                }
            }
        }

        // Capturar screenshot para debug
        if (!telefoneField || !emailField) {
            console.log('⚠️ Campos ainda não encontrados, capturando screenshot...');
            await page.screenshot({ path: 'debug-campos-edicao.png', fullPage: true });
            
            // Listar todos os inputs da página para debug
            const allInputs = await page.locator('input').all();
            console.log(`📋 Total de inputs encontrados: ${allInputs.length}`);
            
            for (let i = 0; i < Math.min(allInputs.length, 10); i++) {
                const input = allInputs[i];
                const name = await input.getAttribute('name') || 'sem-name';
                const id = await input.getAttribute('id') || 'sem-id';
                const type = await input.getAttribute('type') || 'text';
                const placeholder = await input.getAttribute('placeholder') || 'sem-placeholder';
                console.log(`Input ${i + 1}: name="${name}", id="${id}", type="${type}", placeholder="${placeholder}"`);
            }
        }

        // Validar se encontrou os campos
        if (!telefoneField && !emailField) {
            throw new Error('Nenhum campo de telefone ou email encontrado na tela');
        }

        // Testar validação dos campos
        if (telefoneField) {
            console.log('📱 Testando validação do campo telefone...');
            
            // Limpar o campo
            await telefoneField.clear();
            
            // Tentar salvar sem preencher
            const saveButton = page.locator('button[type="submit"], input[type="submit"], button:has-text("Salvar"), button:has-text("Gravar")').first();
            if (await saveButton.count() > 0) {
                await saveButton.click();
                await page.waitForTimeout(2000);
                
                // Verificar se apareceu mensagem de erro
                const errorMessages = await page.locator('.error, .alert-danger, .invalid-feedback, .text-danger').all();
                let foundTelefoneError = false;
                
                for (const error of errorMessages) {
                    const text = await error.textContent();
                    if (text && text.toLowerCase().includes('telefone')) {
                        foundTelefoneError = true;
                        console.log(`✅ Validação de telefone funcionando: ${text}`);
                        break;
                    }
                }
                
                expect(foundTelefoneError).toBeTruthy();
            }
        }

        if (emailField) {
            console.log('📧 Testando validação do campo email...');
            
            // Limpar o campo
            await emailField.clear();
            
            // Tentar salvar sem preencher
            const saveButton = page.locator('button[type="submit"], input[type="submit"], button:has-text("Salvar"), button:has-text("Gravar")').first();
            if (await saveButton.count() > 0) {
                await saveButton.click();
                await page.waitForTimeout(2000);
                
                // Verificar se apareceu mensagem de erro
                const errorMessages = await page.locator('.error, .alert-danger, .invalid-feedback, .text-danger').all();
                let foundEmailError = false;
                
                for (const error of errorMessages) {
                    const text = await error.textContent();
                    if (text && (text.toLowerCase().includes('email') || text.toLowerCase().includes('e-mail'))) {
                        foundEmailError = true;
                        console.log(`✅ Validação de email funcionando: ${text}`);
                        break;
                    }
                }
                
                expect(foundEmailError).toBeTruthy();
            }
        }

        console.log('✅ Teste de validação concluído com sucesso!');
    });

    test('CT002 - Gerar resumo com IA após selecionar comportamentos', async ({ page }) => {
        console.log('🚀 Iniciando teste de geração de resumo com IA...');

        // Navegar para banco de currículos
        await sofia.navegarParaBancoCurriculos();
        
        // Aguardar carregamento da tabela
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(3000);

        // Clicar no ícone de edição do primeiro currículo
        console.log('✏️ Abrindo edição de currículo...');
        
        const editButton = await page.locator('a[title="Editar Currículo"], .icon-alterar, a[onclick*="editarCurriculo"]').first();
        await editButton.click();
        
        // Aguardar carregamento da tela de edição
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(5000);

        console.log('✅ Tela de edição carregada');

        // Procurar pela seção de comportamentos
        await sofia.executarComRetry(async () => {
            console.log('🔍 Procurando seção de comportamentos...');
            
            // Possíveis seletores para comportamentos
            const behaviorSelectors = [
                'a[href*="comportamento"]',
                'button:has-text("Comportamento")',
                'a:has-text("Comportamento")',
                '.nav-tabs a:has-text("Comportamento")',
                'button[onclick*="comportamento"]',
                'a[onclick*="comportamento"]'
            ];
            
            let behaviorButton = null;
            
            for (const selector of behaviorSelectors) {
                const button = page.locator(selector).first();
                if (await button.count() > 0) {
                    behaviorButton = button;
                    console.log(`✅ Botão comportamentos encontrado: ${selector}`);
                    break;
                }
            }

            if (!behaviorButton) {
                throw new Error('Botão de comportamentos não encontrado');
            }

            await behaviorButton.click();
            await page.waitForTimeout(3000);

            // Procurar por checkboxes ou opções de comportamento
            console.log('🎯 Procurando opções de comportamento...');
            
            const behaviorOptions = await page.locator('input[type="checkbox"], .checkbox, .behavior-option').all();
            
            if (behaviorOptions.length === 0) {
                throw new Error('Nenhuma opção de comportamento encontrada');
            }

            // Selecionar algumas opções
            const maxOptions = Math.min(3, behaviorOptions.length);
            for (let i = 0; i < maxOptions; i++) {
                try {
                    await behaviorOptions[i].check();
                    console.log(`✅ Comportamento ${i + 1} selecionado`);
                } catch (error) {
                    console.log(`⚠️ Erro ao selecionar comportamento ${i + 1}: ${error.message}`);
                }
            }

            // Procurar botão de gerar resumo com IA
            console.log('🤖 Procurando botão de IA...');
            
            const aiButtonSelectors = [
                'button:has-text("IA")',
                'button:has-text("Gerar")',
                'button:has-text("Resumo")',
                'button[onclick*="ia"]',
                'button[onclick*="gerar"]',
                '.ai-button',
                '.generate-button'
            ];
            
            let aiButton = null;
            
            for (const selector of aiButtonSelectors) {
                const button = page.locator(selector).first();
                if (await button.count() > 0) {
                    aiButton = button;
                    console.log(`✅ Botão IA encontrado: ${selector}`);
                    break;
                }
            }

            if (!aiButton) {
                console.log('⚠️ Botão de IA não encontrado, capturando screenshot...');
                await page.screenshot({ path: 'debug-ia-button.png', fullPage: true });
                throw new Error('Botão de geração com IA não encontrado');
            }

            await aiButton.click();
            await page.waitForTimeout(5000);

            // Verificar se o resumo foi gerado
            const resumoField = page.locator('textarea[name*="resumo"], textarea[id*="resumo"], .resumo-field').first();
            
            if (await resumoField.count() > 0) {
                const resumoContent = await resumoField.inputValue();
                expect(resumoContent.length).toBeGreaterThan(0);
                console.log('✅ Resumo gerado com sucesso!');
            } else {
                console.log('⚠️ Campo de resumo não encontrado');
            }

        }, 3, 'Teste de geração de resumo com IA');

        console.log('✅ Teste de IA concluído!');
    });
});
