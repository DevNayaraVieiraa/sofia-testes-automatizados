// pages/BasePage.js
class BasePage {
  constructor(page) {
    this.page = page;
    this.timeout = 30000;
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async takeScreenshot(name) {
    return await this.page.screenshot({ 
      path: `screenshots/${name}-${Date.now()}.png`,
      fullPage: true 
    });
  }

  async clickWithRetry(selector, retries = 3) {
    for (let i = 0; i < retries; i++) {
      try {
        await this.page.click(selector, { timeout: 10000 });
        return;
      } catch (error) {
        if (i === retries - 1) throw error;
        await this.page.waitForTimeout(1000);
      }
    }
  }
}

// pages/LoginPage.js
class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = 'input[type="email"]';
    this.passwordInput = 'input[type="password"]';
    this.loginButton = 'button:has-text("Acessar o sistema")';
  }

  async navigate() {
    await this.page.goto('/');
    await this.waitForPageLoad();
  }

  async login(email, password) {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    
    await Promise.all([
      this.page.waitForURL('**/home.html*'),
      this.page.click(this.loginButton)
    ]);
    
    await this.waitForPageLoad();
  }
}

// pages/NavigationPage.js
class NavigationPage extends BasePage {
  constructor(page) {
    super(page);
    this.menuSelectors = {
      curriculos: [
        'text="Currículos"',
        '[data-menu="curriculos"]',
        'a[href*="curriculos"]',
        'button:has-text("Currículos")'
      ],
      bancoCurriculos: [
        'text="Banco de currículos"',
        'a[href*="banco-curriculos"]',
        'button:has-text("Banco de currículos")'
      ]
    };
  }

  async openMenu(menuName) {
    const selectors = this.menuSelectors[menuName];
    if (!selectors) {
      throw new Error(`Menu ${menuName} não encontrado na configuração`);
    }

    // Tentar abrir menu lateral se necessário
    try {
      await this.page.click('.menu-toggle, [data-toggle="sidebar"]', { timeout: 5000 });
      await this.page.waitForTimeout(500);
    } catch (e) {
      // Menu pode já estar aberto
    }

    // Tentar cada seletor até encontrar um que funcione
    for (const selector of selectors) {
      try {
        const element = this.page.locator(selector);
        if (await element.isVisible({ timeout: 5000 })) {
          await element.click();
          return;
        }
      } catch (e) {
        continue;
      }
    }

    throw new Error(`Não foi possível encontrar o menu: ${menuName}`);
  }

  async navigateToCurriculos() {
    await this.openMenu('curriculos');
    await this.page.waitForTimeout(500); // Aguardar submenu
    await this.openMenu('bancoCurriculos');
    await this.page.waitForURL('**/curriculos/**');
    await this.waitForPageLoad();
  }
}

// pages/CurriculosPage.js
class CurriculosPage extends BasePage {
  constructor(page) {
    super(page);
    this.pageTitle = 'h1:has-text("Banco de currículos")';
    this.curriculosTable = 'table tbody';
    this.firstRow = 'tbody tr:first-child';
  }

  async waitForLoad() {
    await this.page.waitForSelector(this.pageTitle, { timeout: this.timeout });
    await this.page.waitForSelector(this.curriculosTable, { timeout: this.timeout });
    await this.waitForPageLoad();
  }

  async exportFirstCurriculumToPDF() {
    // Aguardar tabela carregar
    await this.page.waitForSelector(`${this.firstRow}`, { timeout: this.timeout });

    // Encontrar botão de PDF
    const pdfSelectors = [
      `${this.firstRow} [title*="PDF"], [title*="pdf"]`,
      `${this.firstRow} .btn-pdf, .icon-pdf`,
      `${this.firstRow} a[href*="pdf"]`,
      `${this.firstRow} [data-action="pdf"]`
    ];

    let pdfButton = null;
    for (const selector of pdfSelectors) {
      try {
        const element = this.page.locator(selector);
        if (await element.isVisible({ timeout: 5000 })) {
          pdfButton = element;
          break;
        }
      } catch (e) {
        continue;
      }
    }

    if (!pdfButton) {
      throw new Error('Botão de exportar PDF não encontrado');
    }

    // Configurar download e clicar
    const downloadPromise = this.page.waitForEvent('download', { timeout: 30000 });
    await pdfButton.click();
    const download = await downloadPromise;

    return download;
  }

  async getCurriculumCount() {
    const rows = this.page.locator('tbody tr');
    return await rows.count();
  }
}

// utils/TestHelpers.js
class TestHelpers {
  static async setupTest(page) {
    const loginPage = new LoginPage(page);
    const navigation = new NavigationPage(page);

    // Login
    await loginPage.navigate();
    await loginPage.login('nayara.vieira@gpnet.com.br', 'Ujvitaqe1!');

    // Navegar para currículos
    await navigation.navigateToCurriculos();

    return {
      curriculosPage: new CurriculosPage(page)
    };
  }

  static generateTestData() {
    const timestamp = Date.now();
    return {
      email: `teste${timestamp}@gpnet.com.br`,
      telefone: `(11) 99999-${timestamp.toString().slice(-4)}`,
      nome: `Teste Automatizado ${timestamp}`
    };
  }

  static async validateDownload(download, expectedExtension = '.pdf') {
    const filename = download.suggestedFilename();
    expect(filename).toMatch(new RegExp(`\\${expectedExtension}$`, 'i'));

    // Salvar e verificar tamanho
    const path = `downloads/teste-${Date.now()}${expectedExtension}`;
    await download.saveAs(path);

    const fs = require('fs');
    const stats = fs.statSync(path);
    expect(stats.size).toBeGreaterThan(0);

    return path;
  }
}

module.exports = {
  BasePage,
  LoginPage,
  NavigationPage,
  CurriculosPage,
  TestHelpers
};