// utils/TestHelpers.js
const { expect } = require('@playwright/test');
const { LoginPage, NavigationPage, CurriculosPage } = require('../pages');
const fs = require('fs');
const path = require('path');

class TestHelpers {
  static async setupTest(page) {
    const loginPage = new LoginPage(page);
    const navigation = new NavigationPage(page);

    await loginPage.navigate();
    await loginPage.login('nayara.vieira@gpnet.com.br', 'Ujvitaqe1!');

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

    const savePath = path.join('downloads', `teste-${Date.now()}${expectedExtension}`);
    await download.saveAs(savePath);

    const stats = fs.statSync(savePath);
    expect(stats.size).toBeGreaterThan(0);

    return savePath;
  }
}

module.exports = TestHelpers;