// pages/CurriculosPage.js
const BasePage = require('./BasePage');
const { expect } = require('@playwright/test');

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
    await this.page.waitForSelector(`${this.firstRow}`, { timeout: this.timeout });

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

module.exports = CurriculosPage;