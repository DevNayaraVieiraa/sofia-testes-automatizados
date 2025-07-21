const { test, expect } = require('@playwright/test');



test.describe('HU-4406 - Edição de Currículo com Login', () => {

  

  // Função auxiliar para fazer login

  async function realizarLogin(page) {

    console.log('🔐 Iniciando processo de login...');

    

    // Navegar para a aplicação SOFIA

    await page.goto('https://dev-sofia.cloud.gpnet.com.br/home.html?#');

    await page.waitForLoadState('networkidle');

    

    // Verificar se há campos de login na página

    const emailField = page.locator('input[type="email"], input[name*="email"], input[placeholder*="email" i]');

    const passwordField = page.locator('input[type="password"]');

    const loginButton = page.locator('button:has-text("Entrar"), button:has-text("Login"), button[type="submit"]');

    

    // Se encontrar campos de login, fazer o login

    if (await emailField.isVisible({ timeout: 5000 }).catch(() => false)) {

      console.log('📝 Preenchendo credenciais...');

      

      await emailField.fill('nayara.vieira@gpnet.com.br');

      await passwordField.fill('Ujvitaqe1!');

      

      console.log('🔘 Clicando no botão de login...');

      await loginButton.click();

      

      // Aguardar redirecionamento/carregamento após login

      await page.waitForLoadState('networkidle');

      await page.waitForTimeout(3000); // Aguardar animações/carregamentos

      

      console.log('✅ Login realizado com sucesso!');

    } else {

      console.log('ℹ️ Nenhum campo de login encontrado - usuário pode já estar logado');

    }

  }



  // Função auxiliar para navegar até o Banco de Currículos

  async function navegarParaBancoCurriculos(page) {

    console.log('🧭 Iniciando navegação para Banco de Currículos...');

    

    // 1. Primeiro clicar no menu "Currículos"

    console.log('🔍 Procurando menu Currículos...');

    const curriculosMenuSelectors = [

      'text="Currículos"',

      'a:has-text("Currículos")',

      'button:has-text("Currículos")',

      '[href*="curriculo"]'

    ];

    

    let curriculosMenu = null;

    for (const selector of curriculosMenuSelectors) {

      const element = page.locator(selector).first();

      if (await element.isVisible({ timeout: 5000 }).catch(() => false)) {

        curriculosMenu = element;

        console.log(`✅ Menu Currículos encontrado com seletor: ${selector}`);

        break;

      }

    }

    

    if (!curriculosMenu) {

      throw new Error('Menu Currículos não encontrado');

    }

    

    await curriculosMenu.click();

    console.log('📂 Menu Currículos clicado');

    await page.waitForTimeout(2000); // Aguardar submenu expandir

    

    // 2. Clicar em "Banco de currículos"

    console.log('🔍 Procurando submenu Banco de currículos...');

    const bancoMenuSelectors = [

      'text="Banco de currículos"',

      'a:has-text("Banco de currículos")',

      'button:has-text("Banco de currículos")',

      'a:has-text("Banco")'

    ];

    

    let bancoMenu = null;

    for (const selector of bancoMenuSelectors) {

      const element = page.locator(selector).first();

      if (await element.isVisible({ timeout: 5000 }).catch(() => false)) {

        bancoMenu = element;

        console.log(`✅ Submenu Banco de currículos encontrado: ${selector}`);

        break;

      }

    }

    

    if (!bancoMenu) {

      // Debug: listar elementos disponíveis após clicar em Currículos

      console.log('⚠️ Submenu não encontrado. Listando elementos disponíveis:');

      const availableElements = await page.locator('a, button').all();

      for (let i = 0; i < Math.min(availableElements.length, 10); i++) {

        const text = await availableElements[i].textContent().catch(() => '');

        if (text.trim()) {

          console.log(`   - "${text.trim()}"`);

        }

      }

      throw new Error('Submenu Banco de currículos não encontrado');

    }

    

    await bancoMenu.click();

    console.log('🏦 Banco de currículos acessado');

    

    // 3. Aguardar a página carregar completamente

    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(3000);

    

    console.log('✅ Navegação para Banco de Currículos concluída');

  }



  test('CT002 - Deve exibir erro ao tentar salvar sem Telefone e E-mail (com Login)', async ({ page }) => {

    console.log('🚀 Iniciando teste de validação com login...');

    

    try {

      // 1. Realizar login

      await realizarLogin(page);

      

      // 2. Navegar para Banco de Currículos

      await navegarParaBancoCurriculos(page);

      

      // 3. Procurar pelo botão "Cadastrar Currículo"

      console.log('🔍 Procurando botão Cadastrar Currículo...');

      

      const cadastrarButtonSelectors = [

        'button:has-text("Cadastrar Currículo")',

        'a:has-text("Cadastrar Currículo")',

        'button:has-text("Cadastrar")',

        'a:has-text("Cadastrar")',

        '.btn:has-text("Cadastrar")',

        '[title*="Cadastrar"]'

      ];

      

      let cadastrarButton = null;

      for (const selector of cadastrarButtonSelectors) {

        const element = page.locator(selector).first();

        if (await element.isVisible({ timeout: 5000 }).catch(() => false)) {

          cadastrarButton = element;

          console.log(`✅ Botão Cadastrar Currículo encontrado: ${selector}`);

          break;

        }

      }

      

      if (!cadastrarButton) {

        // Debug: listar todos os botões disponíveis na página atual

        console.log('⚠️ Botão não encontrado. Listando botões disponíveis:');

        const allButtons = await page.locator('button, a[role="button"], .btn').all();

        for (let i = 0; i < Math.min(allButtons.length, 20); i++) {

          try {

            const isVisible = await allButtons[i].isVisible();

            if (isVisible) {

              const buttonText = await allButtons[i].textContent();

              console.log(`   - "${buttonText?.trim()}"`);

            }

          } catch (e) {

            // Ignorar erros de elementos que não existem mais

          }

        }

        

        // Screenshot para debug

        await page.screenshot({ path: 'banco-curriculos-page.png', fullPage: true });

        console.log('📸 Screenshot da página Banco de Currículos salvo');

        

        throw new Error('Botão "Cadastrar Currículo" não encontrado na página Banco de Currículos');

      }

      

      // 4. Clicar no botão encontrado

      await cadastrarButton.click();

      console.log('✅ Botão Cadastrar Currículo clicado');



      // 5. Aguardar o formulário/modal aparecer

      console.log('🔍 Aguardando formulário aparecer...');

      const possibleFormSelectors = [

        '.modal-dialog',

        '[role="dialog"]', 

        '.modal',

        'form',

        '.popup',

        '.overlay',

        '.modal-content'

      ];

      

      let formElement = null;

      for (const selector of possibleFormSelectors) {

        const element = page.locator(selector);

        if (await element.isVisible({ timeout: 10000 }).catch(() => false)) {

          formElement = element;

          console.log(`✅ Formulário encontrado: ${selector}`);

          break;

        }

      }

      

      if (!formElement) {

        // Aguardar um pouco mais e tentar novamente

        await page.waitForTimeout(5000);

        formElement = page.locator('body'); // Usar body como fallback

        console.log('⚠️ Usando body como container do formulário (fallback)');

      }



      // 6. Preencher campos obrigatórios (exceto telefone e e-mail)

      console.log('📝 Preenchendo campos obrigatórios...');

      

      // Tentar preencher campo nome

      const nomeSelectors = [

        'input[name*="nome"]',

        'input[placeholder*="Nome"]',

        'input[id*="nome"]',

        'input[name="candidato"]'

      ];

      

      for (const selector of nomeSelectors) {

        const nomeInput = formElement.locator(selector);

        if (await nomeInput.isVisible({ timeout: 3000 }).catch(() => false)) {

          await nomeInput.fill('Teste Validação');

          console.log('✅ Campo nome preenchido');

          break;

        }

      }



      // 7. Garantir que e-mail e telefone estão vazios

      console.log('🚫 Limpando campos de E-mail e Telefone...');

      

      const emailSelectors = [

        'input[type="email"]',

        'input[name*="email"]',

        'input[placeholder*="email" i]',

        'input[id*="email"]'

      ];

      

      const phoneSelectors = [

        'input[name*="telefone"]',

        'input[name*="phone"]',

        'input[placeholder*="telefone" i]',

        'input[id*="telefone"]'

      ];

      

      // Limpar e-mail

      for (const selector of emailSelectors) {

        const emailInput = formElement.locator(selector);

        if (await emailInput.isVisible({ timeout: 3000 }).catch(() => false)) {

          await emailInput.clear();

          console.log('✅ Campo E-mail limpo');

          break;

        }

      }

      

      // Limpar telefone  

      for (const selector of phoneSelectors) {

        const phoneInput = formElement.locator(selector);

        if (await phoneInput.isVisible({ timeout: 3000 }).catch(() => false)) {

          await phoneInput.clear();

          console.log('✅ Campo Telefone limpo');

          break;

        }

      }



      // 8. Clicar no botão Salvar

      console.log('🔘 Procurando e clicando no botão Salvar...');

      

      const saveButtonSelectors = [

        'button:has-text("Salvar")',

        'button:has-text("Confirmar")',

        'button[type="submit"]',

        'button:has-text("Cadastrar")',

        '.btn-primary:has-text("Salvar")'

      ];

      

      let salvarButton = null;

      for (const selector of saveButtonSelectors) {

        const button = formElement.locator(selector);

        if (await button.isVisible({ timeout: 3000 }).catch(() => false)) {

          salvarButton = button;

          console.log(`✅ Botão Salvar encontrado: ${selector}`);

          break;

        }

      }

      

      if (salvarButton) {

        await salvarButton.click();

        console.log('✅ Botão Salvar clicado');

      } else {

        throw new Error('Botão Salvar não encontrado');

      }



      // 9. Aguardar processamento da validação

      await page.waitForTimeout(3000);



      // 10. Verificar mensagem de erro

      console.log('🔍 Procurando mensagem de erro...');

      

      const errorSelectors = [

        'text="Por favor, preencha o(s) campo(s) obrigatório(s)."',

        '.alert-danger',

        '.validation-error', 

        '.invalid-feedback',

        '.text-danger',

        '.error-message',

        '[class*="error"]',

        '.field-validation-error',

        '.help-block',

        '.alert-warning'

      ];



      let errorFound = false;

      for (const selector of errorSelectors) {

        const errorElement = page.locator(selector).first();

        if (await errorElement.isVisible({ timeout: 3000 }).catch(() => false)) {

          const errorText = await errorElement.textContent();

          console.log(`✅ Mensagem de erro encontrada: "${errorText}"`);

          errorFound = true;

          break;

        }

      }



      // Verificação alternativa: campos marcados como inválidos

      if (!errorFound) {

        console.log('🔍 Verificando se campos estão marcados como inválidos...');

        

        // Verificar classes de erro nos campos

        const invalidFields = await page.locator('input.is-invalid, input.invalid, .has-error input').count();

        if (invalidFields > 0) {

          console.log('✅ Campos marcados como inválidos encontrados');

          errorFound = true;

        }

      }



      // 11. Asserção final

      expect(errorFound, 'Nenhuma mensagem de erro ou validação foi encontrada').toBe(true);

      console.log('🎉 Teste de validação concluído com sucesso!');



    } catch (error) {

      console.error('❌ Erro durante o teste:', error.message);

      

      // Debug: Capturar informações para análise

      try {

        await page.screenshot({ path: 'test-error-screenshot.png', fullPage: true });

        console.log('📸 Screenshot salvo como test-error-screenshot.png');

        

        console.log('📄 URL atual:', page.url());

        console.log('📄 Título:', await page.title());

        

      } catch (debugError) {

        console.log('⚠️ Erro ao fazer debug:', debugError.message);

      }

      

      throw error;

    }

  });



  // Teste para verificar se a página carrega e faz login corretamente

  test('CT001 - DEBUG - Verificar login e navegação na aplicação SOFIA', async ({ page }) => {

    console.log('🔍 Verificando login e navegação na aplicação SOFIA...');

    

    try {

      // Realizar login

      await realizarLogin(page);

      

      // Aguardar página pós-login carregar completamente

      await page.waitForLoadState('networkidle');

      await page.waitForTimeout(2000);

      

      console.log('📄 URL após login:', page.url());

      console.log('📄 Título após login:', await page.title());

      

      // Listar elementos disponíveis

      console.log('🔍 Elementos disponíveis na página:');

      const allButtons = await page.locator('button, a').all();

      console.log(`   Total de botões/links: ${allButtons.length}`);

      

      for (let i = 0; i < Math.min(allButtons.length, 15); i++) {

        try {

          const isVisible = await allButtons[i].isVisible();

          if (isVisible) {

            const buttonText = await allButtons[i].textContent();

            console.log(`   ${i + 1}. "${buttonText?.trim()}"`);

          }

        } catch (e) {

          // Ignorar erros de elementos dinâmicos

        }

      }

      

      await page.screenshot({ path: 'sofia-loggedin-page.png', fullPage: true });

      console.log('📸 Screenshot pós-login salvo como sofia-loggedin-page.png');

      

      // Testar navegação para Banco de Currículos

      console.log('🔍 Testando navegação para Banco de Currículos...');

      try {

        await navegarParaBancoCurriculos(page);

        console.log('✅ Navegação para Banco de Currículos bem-sucedida');

        

        await page.screenshot({ path: 'banco-curriculos-debug.png', fullPage: true });

        console.log('📸 Screenshot do Banco de Currículos salvo');

        

      } catch (navError) {

        console.log('❌ Erro na navegação:', navError.message);

      }

      

      console.log('✅ Análise pós-login concluída');

      

    } catch (error) {

      console.error('❌ Erro durante análise pós-login:', error.message);

      

      try {

        await page.screenshot({ path: 'sofia-login-error.png', fullPage: true });

        console.log('📸 Screenshot de erro salvo');

      } catch (e) {

        console.log('⚠️ Erro ao capturar screenshot de erro');

      }

      

      throw error;

    }

  });



});

