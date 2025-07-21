// base/SofiaTestBase.js
const { expect } = require('@playwright/test');

class SofiaTestBase {
    constructor(page) {
        this.page = page;
        this.baseURL = 'https://dev-sofia.cloud.gpnet.com.br';
        this.timeout = 30000;
        
        // Credenciais de teste
        this.usuario = 'nayara.vieira@gpnet.com.br';
        this.senha = 'Ujvitaqe1!';
    }

    async navegarPara(url) {
        console.log(`🔗 Navegando para: ${url}`);
        await this.page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
        await this.page.waitForTimeout(2000);
    }

    async realizarLogin() {
        console.log('🔐 Realizando login...');
        
        try {
            // Navegar para página de login
            await this.navegarPara(this.baseURL);
            
            // Aguardar elementos de login carregarem
            await this.page.waitForLoadState('networkidle');
            
            // Tentar diferentes seletores para email
            const seletoresEmail = [
                'input[name="email"]',
                'input[type="email"]',
                'input[placeholder*="email" i]',
                'input[placeholder*="usuário" i]',
                '#email',
                '#usuario',
                'input:first-of-type'
            ];
            
            let campoEmail = null;
            for (const seletor of seletoresEmail) {
                try {
                    const elemento = this.page.locator(seletor);
                    if (await elemento.isVisible({ timeout: 5000 })) {
                        campoEmail = elemento;
                        console.log(`✅ Campo email encontrado: ${seletor}`);
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            if (!campoEmail) {
                throw new Error('Campo de email não encontrado');
            }
            
            // Tentar diferentes seletores para senha
            const seletoresSenha = [
                'input[name="password"]',
                'input[type="password"]',
                'input[placeholder*="senha" i]',
                '#password',
                '#senha'
            ];
            
            let campoSenha = null;
            for (const seletor of seletoresSenha) {
                try {
                    const elemento = this.page.locator(seletor);
                    if (await elemento.isVisible({ timeout: 5000 })) {
                        campoSenha = elemento;
                        console.log(`✅ Campo senha encontrado: ${seletor}`);
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            if (!campoSenha) {
                throw new Error('Campo de senha não encontrado');
            }
            
            // Preencher credenciais
            await campoEmail.fill(this.usuario);
            await campoSenha.fill(this.senha);
            
            console.log('📝 Credenciais preenchidas');
            
            // Tentar diferentes seletores para botão de login
            const seletoresBotao = [
                'button[type="submit"]',
                'input[type="submit"]',
                'button:has-text("Entrar")',
                'button:has-text("Login")',
                'button:has-text("Acessar")',
                '.btn-primary',
                '.btn-login'
            ];
            
            let botaoLogin = null;
            for (const seletor of seletoresBotao) {
                try {
                    const elemento = this.page.locator(seletor);
                    if (await elemento.isVisible({ timeout: 5000 })) {
                        botaoLogin = elemento;
                        console.log(`✅ Botão login encontrado: ${seletor}`);
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            if (!botaoLogin) {
                throw new Error('Botão de login não encontrado');
            }
            
            // Clicar no botão de login
            await botaoLogin.click();
            console.log('🔑 Botão de login clicado');
            
            // Aguardar redirecionamento
            await this.page.waitForLoadState('networkidle', { timeout: 30000 });
            await this.page.waitForTimeout(3000);
            
            console.log('✅ Login realizado com sucesso!');
            
        } catch (error) {
            console.log(`❌ Erro no login: ${error.message}`);
            await this.capturarScreenshot('login-erro');
            throw error;
        }
    }

    async verificarLoginSucesso() {
        try {
            // Verificar se não está mais na página de login
            const url = this.page.url();
            const naoEstaNoLogin = !url.includes('login') && !url.includes('auth');
            
            if (naoEstaNoLogin) {
                console.log('✅ URL mudou - login bem-sucedido');
                return true;
            }
            
            // Verificar elementos que indicam usuário logado
            const indicadoresLogin = [
                '.user-menu',
                '.navbar-nav',
                'a:has-text("Sair")',
                'a:has-text("Logout")',
                '.fa-user',
                '.dropdown-toggle'
            ];
            
            for (const seletor of indicadoresLogin) {
                const elemento = this.page.locator(seletor);
                if (await elemento.isVisible({ timeout: 5000 })) {
                    console.log(`✅ Elemento de usuário logado encontrado: ${seletor}`);
                    return true;
                }
            }
            
            return false;
            
        } catch (error) {
            console.log(`⚠️ Erro ao verificar login: ${error.message}`);
            return false;
        }
    }

    async navegarParaBancoCurriculos() {
        console.log('🗂️ Navegando para Banco de Currículos...');
        
        try {
            // Tentar diferentes formas de navegar
            const seletoresMenu = [
                'a:has-text("Currículos")',
                'a:has-text("Banco de Currículos")',
                'a[href*="curriculo"]',
                'a[href*="curriculum"]',
                '.nav-link:has-text("Currículos")'
            ];
            
            let menuEncontrado = false;
            for (const seletor of seletoresMenu) {
                try {
                    const menu = this.page.locator(seletor).first();
                    if (await menu.isVisible({ timeout: 5000 })) {
                        await menu.click();
                        menuEncontrado = true;
                        console.log(`✅ Menu clicado: ${seletor}`);
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            if (!menuEncontrado) {
                // Tentar navegar diretamente pela URL
                await this.navegarPara(`${this.baseURL}/curriculos`);
            }
            
            await this.page.waitForLoadState('networkidle');
            await this.page.waitForTimeout(3000);
            
            console.log('✅ Navegação para Banco de Currículos concluída');
            
        } catch (error) {
            console.log(`❌ Erro na navegação: ${error.message}`);
            throw error;
        }
    }

    async aguardarTabelaCarregar() {
        console.log('⏳ Aguardando tabela carregar...');
        
        const seletoresTabela = [
            'table',
            '.table',
            'tbody',
            '.datatable',
            '.grid'
        ];
        
        for (const seletor of seletoresTabela) {
            try {
                await this.page.waitForSelector(seletor, { timeout: 15000 });
                console.log(`✅ Tabela carregada: ${seletor}`);
                return;
            } catch (e) {
                continue;
            }
        }
        
        console.log('⚠️ Nenhuma tabela encontrada, mas continuando...');
    }

    async contarLinhasTabela() {
        try {
            const linhas = this.page.locator('tbody tr');
            const total = await linhas.count();
            return total;
        } catch (error) {
            console.log(`⚠️ Erro ao contar linhas: ${error.message}`);
            return 0;
        }
    }

    async clicarPesquisar() {
        const seletoresPesquisa = [
            'button:has-text("Pesquisar")',
            'button:has-text("Buscar")',
            'button[type="submit"]',
            '.btn-search',
            'input[type="submit"]'
        ];
        
        for (const seletor of seletoresPesquisa) {
            try {
                const botao = this.page.locator(seletor);
                if (await botao.isVisible({ timeout: 3000 })) {
                    await botao.click();
                    console.log(`✅ Pesquisa executada: ${seletor}`);
                    return true;
                }
            } catch (e) {
                continue;
            }
        }
        
        console.log('⚠️ Botão de pesquisa não encontrado');
        return false;
    }

    async capturarScreenshot(nome) {
        try {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const nomeArquivo = `${nome}-${timestamp}.png`;
            await this.page.screenshot({ 
                path: `screenshots/${nomeArquivo}`, 
                fullPage: true 
            });
            console.log(`📸 Screenshot capturado: ${nomeArquivo}`);
        } catch (error) {
            console.log(`⚠️ Erro ao capturar screenshot: ${error.message}`);
        }
    }
}

module.exports = { SofiaTestBase };
