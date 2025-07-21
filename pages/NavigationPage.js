// pages/NavigationPage.js
const BasePage = require('./BasePage');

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

    try {
      await this.page.click('.menu-toggle, [data-toggle="sidebar"]', { timeout: 5000 });
      await this.page.waitForTimeout(500);
    } catch (e) {
      // Menu pode já estar aberto
    }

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
    await this.page.waitForTimeout(500);
    await this.openMenu('bancoCurriculos');
    await this.page.waitForURL('**/curriculos/**');
    await this.waitForPageLoad();
  }
}

module.exports = NavigationPage;