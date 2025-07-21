/**
 * Gerador de dados para testes automatizados
 * Sistema SOFIA
 */

class DataGenerators {
    /**
     * Gera um email único para testes
     */
    static gerarEmail(prefixo = 'teste') {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        return ${prefixo}@sofia.teste.com;
    }
    
    /**
     * Gera um telefone válido
     */
    static gerarTelefone() {
        const ddd = Math.floor(Math.random() * 89) + 11; // DDD entre 11 e 99
        const numero = Math.floor(Math.random() * 900000000) + 100000000;
        const numeroStr = numero.toString();
        return () 9-;
    }
    
    /**
     * Gera um CNPJ válido para testes
     */
    static gerarCNPJ() {
        // CNPJ fictício válido para testes
        const cnpjs = [
            '11.222.333/0001-81',
            '12.345.678/0001-90',
            '98.765.432/0001-10',
            '11.111.111/0001-11',
            '22.222.222/0001-22'
        ];
        return cnpjs[Math.floor(Math.random() * cnpjs.length)];
    }
    
    /**
     * Gera um CPF válido para testes
     */
    static gerarCPF() {
        // CPF fictício válido para testes
        const cpfs = [
            '111.111.111-11',
            '222.222.222-22', 
            '333.333.333-33',
            '444.444.444-44',
            '555.555.555-55'
        ];
        return cpfs[Math.floor(Math.random() * cpfs.length)];
    }
    
    /**
     * Gera um nome completo aleatório
     */
    static gerarNome() {
        const nomes = [
            'João', 'Maria', 'Pedro', 'Ana', 'Carlos', 'Lucia', 'Paulo', 'Fernanda',
            'Ricardo', 'Juliana', 'Roberto', 'Camila', 'Eduardo', 'Patricia', 'Bruno'
        ];
        const sobrenomes = [
            'Silva', 'Santos', 'Oliveira', 'Souza', 'Lima', 'Ferreira', 'Costa',
            'Rodrigues', 'Almeida', 'Pereira', 'Carvalho', 'Gomes', 'Martins'
        ];
        
        const nome = nomes[Math.floor(Math.random() * nomes.length)];
        const sobrenome1 = sobrenomes[Math.floor(Math.random() * sobrenomes.length)];
        const sobrenome2 = sobrenomes[Math.floor(Math.random() * sobrenomes.length)];
        
        return ${nome}  ;
    }
    
    /**
     * Gera um nome de empresa
     */
    static gerarNomeEmpresa() {
        const prefixos = ['Tech', 'Inova', 'Digital', 'Smart', 'Global', 'Mega', 'Super'];
        const sufixos = ['Solutions', 'Systems', 'Corp', 'Group', 'Company', 'Ltda', 'S.A.'];
        
        const prefixo = prefixos[Math.floor(Math.random() * prefixos.length)];
        const sufixo = sufixos[Math.floor(Math.random() * sufixos.length)];
        const numero = Math.floor(Math.random() * 999) + 1;
        
        return ${prefixo}  ;
    }
    
    /**
     * Gera um título de vaga
     */
    static gerarTituloVaga() {
        const cargos = [
            'Desenvolvedor', 'Analista', 'Gerente', 'Coordenador', 'Especialista',
            'Consultor', 'Supervisor', 'Assistente', 'Técnico', 'Engenheiro'
        ];
        const areas = [
            'Sistemas', 'TI', 'Vendas', 'Marketing', 'RH', 'Financeiro',
            'Qualidade', 'Produção', 'Logística', 'Comercial'
        ];
        const niveis = ['Junior', 'Pleno', 'Senior', 'Especialista'];
        
        const cargo = cargos[Math.floor(Math.random() * cargos.length)];
        const area = areas[Math.floor(Math.random() * areas.length)];
        const nivel = niveis[Math.floor(Math.random() * niveis.length)];
        
        return ${cargo} de  ;
    }
    
    /**
     * Gera um salário aleatório
     */
    static gerarSalario() {
        const salarios = [2500, 3000, 3500, 4000, 4500, 5000, 6000, 7000, 8000, 10000, 12000, 15000];
        return salarios[Math.floor(Math.random() * salarios.length)];
    }
    
    /**
     * Gera uma data no formato DD/MM/YYYY
     */
    static gerarData(diasAtras = 30) {
        const hoje = new Date();
        const dataAleatoria = new Date(hoje.getTime() - (Math.random() * diasAtras * 24 * 60 * 60 * 1000));
        
        const dia = String(dataAleatoria.getDate()).padStart(2, '0');
        const mes = String(dataAleatoria.getMonth() + 1).padStart(2, '0');
        const ano = dataAleatoria.getFullYear();
        
        return ${dia}//;
    }
    
    /**
     * Gera um endereço completo
     */
    static gerarEndereco() {
        const ruas = [
            'Rua das Flores', 'Av. Paulista', 'Rua Augusta', 'Rua Oscar Freire',
            'Av. Faria Lima', 'Rua Consolação', 'Av. Rebouças', 'Rua Teodoro Sampaio'
        ];
        const numero = Math.floor(Math.random() * 9999) + 1;
        const cep = ${Math.floor(Math.random() * 99999).toString().padStart(5, '0')}-;
        
        return {
            rua: ruas[Math.floor(Math.random() * ruas.length)],
            numero: numero.toString(),
            cep: cep,
            cidade: 'São Paulo',
            estado: 'SP'
        };
    }
    
    /**
     * Gera um texto de descrição/resumo
     */
    static gerarDescricao(tipo = 'vaga') {
        if (tipo === 'vaga') {
            return Vaga para profissional com experiência na área. 
                   Requisitos: formação superior, conhecimento em tecnologias modernas.
                   Benefícios: vale refeição, plano de saúde, vale transporte.
                   Horário: 8h às 17h, segunda a sexta.;
        } else if (tipo === 'curriculo') {
            return Profissional experiente com sólida formação acadêmica.
                   Experiência em projetos desafiadores e trabalho em equipe.
                   Busca oportunidade de crescimento profissional.
                   Disponibilidade para viagens e horários flexíveis.;
        }
        return 'Descrição gerada automaticamente para teste.';
    }
    
    /**
     * Gera dados completos para um candidato
     */
    static gerarDadosCandidato() {
        const endereco = this.gerarEndereco();
        return {
            nome: this.gerarNome(),
            email: this.gerarEmail('candidato'),
            telefone: this.gerarTelefone(),
            cpf: this.gerarCPF(),
            endereco: endereco,
            resumo: this.gerarDescricao('curriculo')
        };
    }
    
    /**
     * Gera dados completos para uma empresa
     */
    static gerarDadosEmpresa() {
        const endereco = this.gerarEndereco();
        return {
            razaoSocial: this.gerarNomeEmpresa(),
            nomeFantasia: this.gerarNomeEmpresa().split(' ')[0],
            cnpj: this.gerarCNPJ(),
            email: this.gerarEmail('empresa'),
            telefone: this.gerarTelefone(),
            endereco: endereco
        };
    }
    
    /**
     * Gera dados completos para uma vaga
     */
    static gerarDadosVaga() {
        return {
            titulo: this.gerarTituloVaga(),
            descricao: this.gerarDescricao('vaga'),
            salario: this.gerarSalario(),
            dataPublicacao: this.gerarData(7),
            dataVencimento: this.gerarData(-30) // 30 dias no futuro
        };
    }
}

module.exports = { DataGenerators };
