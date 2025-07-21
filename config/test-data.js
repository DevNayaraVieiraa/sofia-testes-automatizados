/**
 * Dados de teste para o sistema SOFIA
 */

const testData = {
    // Dados de usuários para teste
    users: {
        admin: {
            name: 'Administrador Teste',
            email: 'admin.teste@sofia.com.br',
            password: 'Admin123!',
            role: 'admin',
            permissions: ['all']
        },
        
        operator: {
            name: 'Operador Teste',
            email: 'operador.teste@sofia.com.br',
            password: 'Operador123!',
            role: 'operator',
            permissions: ['read', 'write']
        },
        
        viewer: {
            name: 'Visualizador Teste',
            email: 'viewer.teste@sofia.com.br',
            password: 'Viewer123!',
            role: 'viewer',
            permissions: ['read']
        }
    },
    
    // Dados de empresas para teste
    companies: [
        {
            razaoSocial: 'Tech Solutions Ltda',
            nomeFantasia: 'Tech Solutions',
            cnpj: '12.345.678/0001-90',
            email: 'contato@techsolutions.com.br',
            telefone: '(11) 1234-5678',
            endereco: {
                rua: 'Av. Paulista, 1000',
                cidade: 'São Paulo',
                estado: 'SP',
                cep: '01310-100'
            }
        },
        {
            razaoSocial: 'Inovação Digital S.A.',
            nomeFantasia: 'Inovação Digital',
            cnpj: '98.765.432/0001-10',
            email: 'contato@inovacaodigital.com.br',
            telefone: '(11) 8765-4321',
            endereco: {
                rua: 'Rua Augusta, 500',
                cidade: 'São Paulo',
                estado: 'SP',
                cep: '01305-000'
            }
        }
    ],
    
    // Dados de candidatos para teste
    candidates: [
        {
            nome: 'João Silva Santos',
            email: 'joao.silva@email.com',
            telefone: '(11) 99999-9999',
            cpf: '123.456.789-00',
            endereco: {
                rua: 'Rua das Flores, 123',
                cidade: 'São Paulo',
                estado: 'SP',
                cep: '01234-567'
            },
            resumo: 'Desenvolvedor com 5 anos de experiência em JavaScript e Python.',
            habilidades: ['JavaScript', 'Python', 'React', 'Node.js'],
            experiencia: [
                {
                    empresa: 'Tech Company',
                    cargo: 'Desenvolvedor Full Stack',
                    periodo: '2020-2024',
                    descricao: 'Desenvolvimento de aplicações web'
                }
            ]
        },
        {
            nome: 'Maria Oliveira Costa',
            email: 'maria.oliveira@email.com',
            telefone: '(11) 88888-8888',
            cpf: '987.654.321-00',
            endereco: {
                rua: 'Av. Rebouças, 456',
                cidade: 'São Paulo',
                estado: 'SP',
                cep: '05402-000'
            },
            resumo: 'Analista de sistemas com especialização em banco de dados.',
            habilidades: ['SQL', 'Oracle', 'MySQL', 'PostgreSQL'],
            experiencia: [
                {
                    empresa: 'Data Solutions',
                    cargo: 'Analista de Banco de Dados',
                    periodo: '2019-2024',
                    descricao: 'Administração e otimização de bancos de dados'
                }
            ]
        }
    ],
    
    // Dados de vagas para teste
    jobs: [
        {
            titulo: 'Desenvolvedor Full Stack Senior',
            descricao: 'Vaga para desenvolvedor com experiência em React e Node.js',
            salario: 8000,
            empresa: 'Tech Solutions Ltda',
            requisitos: [
                'Experiência mínima de 3 anos',
                'Conhecimento em React',
                'Conhecimento em Node.js',
                'Inglês intermediário'
            ],
            beneficios: [
                'Vale refeição',
                'Plano de saúde',
                'Vale transporte',
                'Home office'
            ],
            localizacao: {
                cidade: 'São Paulo',
                estado: 'SP',
                remoto: true
            }
        },
        {
            titulo: 'Analista de Sistemas Pleno',
            descricao: 'Vaga para analista com experiência em sistemas corporativos',
            salario: 6000,
            empresa: 'Inovação Digital S.A.',
            requisitos: [
                'Experiência mínima de 2 anos',
                'Conhecimento em Java',
                'Conhecimento em SQL',
                'Formação superior em TI'
            ],
            beneficios: [
                'Vale refeição',
                'Plano de saúde',
                'Vale transporte'
            ],
            localizacao: {
                cidade: 'São Paulo',
                estado: 'SP',
                remoto: false
                    }
    ],
    
    // Dados de configurações do sistema
    systemConfig: {
        general: {
            systemName: 'SOFIA - Sistema de Gestão de RH',
            version: '2.0.0',
            timezone: 'America/Sao_Paulo',
            language: 'pt-BR',
            currency: 'BRL'
        },
        
        email: {
            smtpHost: 'smtp.gmail.com',
            smtpPort: 587,
            smtpUser: 'noreply@sofia.com.br',
            smtpPassword: 'password123',
            fromEmail: 'noreply@sofia.com.br',
            fromName: 'Sistema SOFIA'
        },
        
        limits: {
            maxFileSize: 10485760, // 10MB
            maxUsersPerCompany: 100,
            maxJobsPerCompany: 500,
            maxCandidatesPerJob: 1000
        },
        
        features: {
            allowRegistration: true,
            requireEmailVerification: true,
            enableNotifications: true,
            enableReports: true,
            enableExports: true
        }
    },
    
    // Dados para testes de validação
    validation: {
        validEmails: [
            'teste@email.com',
            'usuario.teste@empresa.com.br',
            'admin@sistema.org',
            'contato@site.net'
        ],
        
        invalidEmails: [
            'email-invalido',
            '@email.com',
            'teste@',
            'teste.com',
            ''
        ],
        
        validPhones: [
            '(11) 99999-9999',
            '(21) 88888-8888',
            '(31) 77777-7777',
            '(47) 66666-6666'
        ],
        
        invalidPhones: [
            '11999999999',
            '(11) 9999-9999',
            '11 99999-9999',
            'telefone',
            ''
        ],
        
        validCNPJs: [
            '11.222.333/0001-81',
            '12.345.678/0001-90',
            '98.765.432/0001-10'
        ],
        
        invalidCNPJs: [
            '123.456.789/0001-00',
            '11.111.111/1111-11',
            '12345678000190',
            'cnpj-invalido',
            ''
        ],
        
        validCPFs: [
            '123.456.789-09',
            '987.654.321-00',
            '111.222.333-96'
        ],
        
        invalidCPFs: [
            '123.456.789-00',
            '111.111.111-11',
            '12345678909',
            'cpf-invalido',
            ''
        ]
    },
    
    // Dados para testes de performance
    performance: {
        loadTesting: {
            users: 10,
            duration: '30s',
            rampUp: '10s'
        },
        
        stressTesting: {
            users: 100,
            duration: '60s',
            rampUp: '30s'
        },
        
        thresholds: {
            pageLoadTime: 3000, // 3 segundos
            apiResponseTime: 1000, // 1 segundo
            errorRate: 0.01 // 1%
        }
    },
    
    // Dados para testes de acessibilidade
    accessibility: {
        standards: ['WCAG2A', 'WCAG2AA'],
        excludeRules: [],
        includeRules: []
    },
    
    // Dados para relatórios
    reports: {
        types: [
            'vagas',
            'candidatos',
            'empresas',
            'usuarios',
            'performance'
        ],
        
        formats: [
            'pdf',
            'excel',
            'csv',
            'html'
        ],
        
        periods: [
            'today',
            'yesterday',
            'last7days',
            'last30days',
            'thisMonth',
            'lastMonth',
            'thisYear',
            'custom'
        ]
    },
    
    // Dados de teste para diferentes cenários
    scenarios: {
        happyPath: {
            description: 'Cenário de sucesso - fluxo normal',
            data: 'valid',
            expectedResult: 'success'
        },
        
        invalidData: {
            description: 'Cenário com dados inválidos',
            data: 'invalid',
            expectedResult: 'validation_error'
        },
        
        emptyFields: {
            description: 'Cenário com campos vazios',
            data: 'empty',
            expectedResult: 'required_field_error'
        },
        
        duplicateData: {
            description: 'Cenário com dados duplicados',
            data: 'duplicate',
            expectedResult: 'duplicate_error'
        },
        
        unauthorized: {
            description: 'Cenário sem permissão',
            data: 'valid',
            expectedResult: 'unauthorized_error'
        }
    },
    
    // Mensagens esperadas do sistema
    expectedMessages: {
        success: {
            save: 'Registro salvo com sucesso',
            update: 'Registro atualizado com sucesso',
            delete: 'Registro excluído com sucesso',
            login: 'Login realizado com sucesso'
        },
        
        error: {
            requiredField: 'Este campo é obrigatório',
            invalidEmail: 'E-mail inválido',
            invalidPhone: 'Telefone inválido',
            invalidCNPJ: 'CNPJ inválido',
            invalidCPF: 'CPF inválido',
            duplicateRecord: 'Registro já existe',
            unauthorized: 'Acesso não autorizado',
            notFound: 'Registro não encontrado'
        },
        
        warning: {
            unsavedChanges: 'Existem alterações não salvas',
            confirmDelete: 'Confirma a exclusão do registro?',
            sessionExpiring: 'Sua sessão expirará em breve'
        },
        
        info: {
            noRecords: 'Nenhum registro encontrado',
            loading: 'Carregando...',
            processing: 'Processando...'
        }
    }
};

/**
 * Obtém dados de teste por categoria
 */
function getTestData(category) {
    return testData[category] || {};
}

/**
 * Obtém um usuário de teste por tipo
 */
function getTestUser(userType = 'admin') {
    return testData.users[userType] || testData.users.admin;
}

/**
 * Obtém uma empresa de teste aleatória
 */
function getRandomCompany() {
    const companies = testData.companies;
    return companies[Math.floor(Math.random() * companies.length)];
}

/**
 * Obtém um candidato de teste aleatório
 */
function getRandomCandidate() {
    const candidates = testData.candidates;
    return candidates[Math.floor(Math.random() * candidates.length)];
}

/**
 * Obtém uma vaga de teste aleatória
 */
function getRandomJob() {
    const jobs = testData.jobs;
    return jobs[Math.floor(Math.random() * jobs.length)];
}

/**
 * Obtém dados de validação por tipo
 */
function getValidationData(type, valid = true) {
    const validationData = testData.validation;
    const key = valid ? alids : invalids;
    return validationData[key] || [];
}

/**
 * Obtém mensagem esperada por categoria e tipo
 */
function getExpectedMessage(category, type) {
    return testData.expectedMessages[category]?.[type] || '';
}

module.exports = {
    testData,
    getTestData,
    getTestUser,
    getRandomCompany,
    getRandomCandidate,
    getRandomJob,
    getValidationData,
    getExpectedMessage
};
