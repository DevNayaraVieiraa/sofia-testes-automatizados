// scripts/redmine-integration.js
const fs = require('fs');
const path = require('path');

class RedmineTestGenerator {
  constructor(config) {
    this.config = {
      redmineUrl: config.redmineUrl || 'https://seu-redmine.com',
      apiKey: config.apiKey,
      projectId: config.projectId,
      testDir: config.testDir || './tests',
      templatesDir: config.templatesDir || './templates'
    };
  }

  // Gerar template de teste baseado na HU do Redmine
  async generateTestFromHU(huNumber, huData) {
    const template = this.getTestTemplate();
    const testContent = this.populateTemplate(template, huNumber, huData);
    
    const fileName = `hu-${huNumber}-${this.slugify(huData.subject)}.spec.js`;
    const filePath = path.join(this.config.testDir, fileName);
    
    fs.writeFileSync(filePath, testContent);
    console.log(`Teste gerado: ${filePath}`);
    
    return filePath;
  }

  getTestTemplate() {
    return `// Auto-generated test for HU #{{HU_NUMBER}}
// Subject: {{HU_SUBJECT}}
// Description: {{HU_DESCRIPTION}}
// Generated on: {{GENERATION_DATE}}

const { test, expect } = require('@playwright/test');
const { TestHelpers } = require('../pages');

test.describe('HU #{{HU_NUMBER}}: {{HU_SUBJECT}}', () => {
  let testContext;

  test.beforeEach(async ({ page }) => {
    testContext = await TestHelpers.setupTest(page);
    // Add any specific setup for this HU
  });

  // Generated test cases based on acceptance criteria
  {{TEST_CASES}}

  test.afterEach(async ({ page }) => {
    // Cleanup if needed
    await page.close();
  });
});
`;
  }

  populateTemplate(template, huNumber, huData) {
    const testCases = this.generateTestCases(huData.acceptanceCriteria || []);
    
    return template
      .replace(/\{\{HU_NUMBER\}\}/g, huNumber)
      .replace(/\{\{HU_SUBJECT\}\}/g, huData.subject || 'Unknown Subject')
      .replace(/\{\{HU_DESCRIPTION\}\}/g, huData.description || 'No description')
      .replace(/\{\{GENERATION_DATE\}\}/g, new Date().toISOString())
      .replace(/\{\{TEST_CASES\}\}/g, testCases);
  }

  generateTestCases(acceptanceCriteria) {
    if (!acceptanceCriteria.length) {
      return `
  test('CT001 - Should implement basic functionality', async ({ page }) => {
    // TODO: Implement test based on HU requirements
    test.skip('Waiting for detailed acceptance criteria');
  });`;
    }

    return acceptanceCriteria.map((criteria, index) => {
      const testNumber = String(index + 1).padStart(3, '0');
      return `
  test('CT${testNumber} - ${this.sanitizeTestName(criteria)}', async ({ page }) => {
    // TODO: Implement test for: ${criteria}
    test.skip('Implementation pending');
  });`;
    }).join('\n');
  }

  sanitizeTestName(text) {
    return text
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80);
  }

  slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 50);
  }

  // Integração com API do Redmine (exemplo)
  async fetchHUFromRedmine(huNumber) {
    // Implementar quando tiver acesso à API do Redmine
    // Por enquanto, retorna dados mock
    return {
      subject: 'Melhorias ao editar Currículo',
      description: 'Implementar melhorias na funcionalidade de edição de currículos',
      acceptanceCriteria: [
        'Deve validar campos obrigatórios',
        'Deve exportar PDF corretamente',
        'Deve carregar dados existentes'
      ]
    };
  }
}

// scripts/generate-tests.js
async function generateTestsFromRedmine() {
  const generator = new RedmineTestGenerator({
    redmineUrl: process.env.REDMINE_URL,
    apiKey: process.env.REDMINE_API_KEY,
    projectId: process.env.REDMINE_PROJECT_ID
  });

  // Exemplo de uso
  const huNumbers = process.argv.slice(2);
  
  if (huNumbers.length === 0) {
    console.log('Uso: node scripts/generate-tests.js 4406 4407 4408');
    return;
  }

  for (const huNumber of huNumbers) {
    try {
      const huData = await generator.fetchHUFromRedmine(huNumber);
      await generator.generateTestFromHU(huNumber, huData);
    } catch (error) {
      console.error(`Erro ao gerar teste para HU ${huNumber}:`, error);
    }
  }
}

// Executar se chamado diretamente
if (require.main === module) {
  generateTestsFromRedmine();
}

module.exports = { RedmineTestGenerator };