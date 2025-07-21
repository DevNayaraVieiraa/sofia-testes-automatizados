/**
 * Funções auxiliares para testes automatizados
 * Sistema SOFIA
 */

class TestHelpers {
    /**
     * Aguarda um elemento aparecer na tela
     */
    static async aguardarElemento(page, seletor, timeout = 10000) {
        try {
            await page.waitForSelector(seletor, { timeout });
            return true;
        } catch (error) {
            console.log(⚠️ Elemento não encontrado: );
            return false;
        }
    }
    
    /**
     * Verifica se um elemento está visível
     */
    static async elementoVisivel(page, seletor) {
        try {
            return await page.locator(seletor).first().isVisible();
        } catch (error) {
            return false;
        }
    }
    
    /**
     * Aguarda o carregamento completo da página
     */
    static async aguardarCarregamentoCompleto(page) {
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(2000); // Aguarda animações
    }
    
    /**
     * Captura screenshot com nome personalizado
     */
    static async capturarScreenshot(page, nome, pasta = 'reports/screenshots') {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = ${pasta}/-.png;
        
        try {
            await page.screenshot({ 
                path: filename, 
                fullPage: true 
            });
            console.log(📸 Screenshot salvo: );
            return filename;
        } catch (error) {
            console.log(❌ Erro ao capturar screenshot: );
            return null;
        }
    }
    
    /**
     * Executa uma função com retry
     */
    static async executarComRetry(funcao, tentativas = 3, delay = 2000, nomeOperacao = 'Operação') {
        for (let i = 0; i < tentativas; i++) {
            try {
                console.log(🔄  - Tentativa /);
                return await funcao();
            } catch (error) {
                console.log(⚠️ Tentativa  falhou: );
                if (i === tentativas - 1) {
                    throw new Error(${nomeOperacao} falhou após  tentativas: );
                }
                await this.aguardar(delay);
            }
        }
    }
    
    /**
     * Aguarda um tempo específico
     */
    static async aguardar(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    /**
     * Formata data para o padrão brasileiro
     */
    static formatarData(data = new Date()) {
        const dia = String(data.getDate()).padStart(2, '0');
        const mes = String(data.getMonth() + 1).padStart(2, '0');
        const ano = data.getFullYear();
        return ${dia}//;
    }
    
    /**
     * Formata hora atual
     */
    static formatarHora(data = new Date()) {
        const hora = String(data.getHours()).padStart(2, '0');
        const minuto = String(data.getMinutes()).padStart(2, '0');
        const segundo = String(data.getSeconds()).padStart(2, '0');
        return ${hora}::;
    }
    
    /**
     * Gera um timestamp único
     */
    static gerarTimestamp() {
        return Date.now().toString();
    }
    
    /**
     * Limpa texto removendo caracteres especiais
     */
    static limparTexto(texto) {
        return texto.replace(/[^a-zA-Z0-9\s]/g, '').trim();
    }
    
    /**
     * Verifica se uma string é um email válido
     */
    static validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    /**
     * Verifica se uma string é um telefone válido (formato brasileiro)
     */
    static validarTelefone(telefone) {
        const regex = /^\(\d{2}\)\s9\d{4}-\d{4}$/;
        return regex.test(telefone);
    }
    
    /**
     * Verifica se uma string é um CNPJ válido
     */
    static validarCNPJ(cnpj) {
        const regex = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/;
        return regex.test(cnpj);
    }
    
    /**
     * Converte texto para slug (URL amigável)
     */
    static textoParaSlug(texto) {
        return texto
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }
    
    /**
     * Gera cor aleatória em hexadecimal
     */
    static gerarCorAleatoria() {
        return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    }
    
    /**
     * Converte bytes para formato legível
     */
    static formatarBytes(bytes, decimais = 2) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const dm = decimais < 0 ? 0 : decimais;
        const tamanhos = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + tamanhos[i];
    }
    
    /**
     * Gera número aleatório entre min e max
     */
    static numeroAleatorio(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    /**
     * Seleciona elemento aleatório de um array
     */
    static elementoAleatorio(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    
    /**
     * Cria diretório se não existir
     */
    static async criarDiretorio(caminho) {
        const fs = require('fs').promises;
        const path = require('path');
        
        try {
            await fs.access(caminho);
        } catch (error) {
            await fs.mkdir(caminho, { recursive: true });
            console.log(📁 Diretório criado: );
        }
    }
    
    /**
     * Salva dados em arquivo JSON
     */
    static async salvarJSON(dados, nomeArquivo, pasta = 'reports') {
        const fs = require('fs').promises;
        const path = require('path');
        
        await this.criarDiretorio(pasta);
        const caminhoCompleto = path.join(pasta, ${nomeArquivo}.json);
        
        try {
            await fs.writeFile(caminhoCompleto, JSON.stringify(dados, null, 2));
            console.log(💾 Dados salvos: );
            return caminhoCompleto;
        } catch (error) {
            console.log(❌ Erro ao salvar JSON: );
            return null;
        }
    }
    
    /**
     * Carrega dados de arquivo JSON
     */
    static async carregarJSON(nomeArquivo, pasta = 'config') {
        const fs = require('fs').promises;
        const path = require('path');
        
        const caminhoCompleto = path.join(pasta, ${nomeArquivo}.json);
        
        try {
            const dados = await fs.readFile(caminhoCompleto, 'utf8');
            return JSON.parse(dados);
        } catch (error) {
            console.log(⚠️ Erro ao carregar JSON: );
            return null;
        }
    }
    
    /**
     * Gera relatório de teste simples
     */
    static gerarRelatorioTeste(nomeTeste, resultado, detalhes = {}) {
        return {
            teste: nomeTeste,
            resultado: resultado,
            timestamp: new Date().toISOString(),
            detalhes: detalhes,
            duracao: detalhes.duracao || 0,
            screenshots: detalhes.screenshots || [],
            erros: detalhes.erros || []
        };
    }
}

module.exports = { TestHelpers };
