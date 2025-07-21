import React, { useState, useEffect } from 'react';
import { 
  Play, CheckCircle, XCircle, Clock, Camera, FileText, Settings, 
  Download, Bell, Zap, Activity, ChevronDown, ChevronRight, 
  BarChart3, Calendar, TestTube, MousePointer, Bot, Target, Trophy, Layers,
  Filter, Search, RefreshCw, TrendingUp, Shield, Cpu, Globe,
  PlayCircle, StopCircle, Info, Code, Sparkles, Rocket
} from 'lucide-react';

// Dados mockados simplificados
const availableTests = [
  {
    id: 'hu-4406',
    name: 'HU-4406 - Edição de Currículo',
    description: 'Validação de campos obrigatórios (telefone e e-mail)',
    status: 'ready',
    lastRun: '15/12/2024 14:30',
    duration: '2m 45s',
    success: true,
    type: 'automated',
    priority: 'high',
    tags: ['login', 'curriculum'],
    automatedSteps: [
      'Realizar login no sistema',
      'Navegar para edição de currículo',
      'Validar campos obrigatórios',
      'Confirmar salvamento'
    ],
    manualSteps: [],
    evidence: ['screenshot_login.png', 'screenshot_validation.png'],
    coverage: 95
  },
  {
    id: 'hu-4684',
    name: 'HU-4684 - Exportação PDF',
    description: 'Teste de exportação PDF com validação de rodapé Ontech',
    status: 'ready',
    lastRun: '15/12/2024 14:25',
    duration: '1m 20s',
    success: true,
    type: 'hybrid',
    priority: 'medium',
    tags: ['pdf', 'export'],
    automatedSteps: [
      'Acessar lista de currículos',
      'Selecionar currículo',
      'Gerar PDF'
    ],
    manualSteps: [
      'Verificar qualidade visual',
      'Validar rodapé Ontech'
    ],
    evidence: ['pdf_sample.pdf'],
    coverage: 88
  },
  {
    id: 'login-flow',
    name: 'Fluxo de Login Completo',
    description: 'Validação de autenticação e navegação',
    status: 'ready',
    lastRun: '15/12/2024 14:20',
    duration: '45s',
    success: true,
    type: 'automated',
    priority: 'critical',
    tags: ['login', 'auth'],
    automatedSteps: [
      'Abrir página de login',
      'Inserir credenciais',
      'Validar redirecionamento'
    ],
    manualSteps: [],
    evidence: ['login_flow.mp4'],
    coverage: 100
  },
  {
    id: 'ux-navigation',
    name: 'Teste de Usabilidade',
    description: 'Avaliação da experiência do usuário',
    status: 'ready',
    lastRun: '15/12/2024 14:10',
    duration: '5m 30s',
    success: true,
    type: 'manual',
    priority: 'medium',
    tags: ['ux', 'accessibility'],
    automatedSteps: [],
    manualSteps: [
      'Avaliar navegação',
      'Verificar responsividade',
      'Testar acessibilidade'
    ],
    evidence: ['usability_report.md'],
    coverage: 75
  },
  {
    id: 'banco-curriculos',
    name: 'Banco de Currículos',
    description: 'Teste de navegação e filtros',
    status: 'ready',
    lastRun: '15/12/2024 14:15',
    duration: '3m 10s',
    success: false,
    type: 'hybrid',
    priority: 'high',
    tags: ['database', 'search'],
    automatedSteps: [
      'Acessar banco de currículos',
      'Aplicar filtros',
      'Testar paginação'
    ],
    manualSteps: [
      'Verificar layout',
      'Validar informações'
    ],
    evidence: ['error_screenshot.png'],
    coverage: 65
  }
];

const App = () => {
  // Estados principais
  const [tests, setTests] = useState(availableTests);
  const [testHistory, setTestHistory] = useState([]);
  const [currentRunning, setCurrentRunning] = useState(null);
  const [logs, setLogs] = useState([]);
  const [settings, setSettings] = useState({
    environment: 'dev-sofia.cloud.gpnet.com.br',
    timeout: 30000,
    retryAttempts: 3,
    screenshotOnFailure: true,
    notifications: true,
    parallelExecution: false,
    maxParallelTests: 3
  });

  // Estados da interface
  const [currentView, setCurrentView] = useState('all');
  const [expandedTest, setExpandedTest] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Funções utilitárias
  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString('pt-BR');
    setLogs(prev => [{
      id: Date.now(),
      timestamp,
      message,
      type
    }, ...prev.slice(0, 99)]);
  };

  const showNotification = (message) => {
    if (settings.notifications) {
      console.log(`📢 ${message}`);
    }
  };

  // Funções de filtros e estatísticas
  const getFilteredTests = () => {
    let filtered = tests;
    
    if (currentView !== 'all') {
      filtered = filtered.filter(test => 
        test.type === currentView || 
        (currentView === 'automated' && test.type === 'hybrid')
      );
    }
    
    if (searchTerm) {
      filtered = filtered.filter(test =>
        test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        test.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        test.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    if (selectedTags.length > 0) {
      filtered = filtered.filter(test =>
        selectedTags.every(tag => test.tags.includes(tag))
      );
    }
    
    return filtered;
  };

  const getStatistics = () => {
    const total = tests.length;
    const automated = tests.filter(t => t.type === 'automated').length;
    const manual = tests.filter(t => t.type === 'manual').length;
    const hybrid = tests.filter(t => t.type === 'hybrid').length;
    const passed = tests.filter(t => t.success).length;
    const failed = tests.filter(t => !t.success).length;
    const successRate = total > 0 ? Math.round((passed / total) * 100) : 0;
    const avgCoverage = total > 0 ? Math.round(tests.reduce((acc, t) => acc + t.coverage, 0) / total) : 0;
    
    return { total, automated, manual, hybrid, passed, failed, successRate, avgCoverage };
  };

  const getAllTags = () => {
    const allTags = new Set();
    tests.forEach(test => {
      test.tags?.forEach(tag => allTags.add(tag));
    });
    return Array.from(allTags).sort();
  };

  // Funções de cores e ícones
  const getStatusColor = (status, success) => {
    if (status === 'running') return 'text-purple-600';
    if (success === false) return 'text-red-500';
    return 'text-emerald-500';
  };

  const getStatusIcon = (status, success) => {
    if (status === 'running') return <Clock className="w-4 h-4 animate-spin" />;
    if (success === false) return <XCircle className="w-4 h-4" />;
    return <CheckCircle className="w-4 h-4" />;
  };

  const getTypeColor = (type) => {
    const colors = {
      automated: 'bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-800 border border-purple-200',
      manual: 'bg-gradient-to-r from-pink-100 to-rose-100 text-pink-800 border border-pink-200',
      hybrid: 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 border border-emerald-200'
    };
    return colors[type] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getTypeIcon = (type) => {
    const icons = {
      automated: <Bot className="w-4 h-4" />,
      manual: <MousePointer className="w-4 h-4" />,
      hybrid: <Layers className="w-4 h-4" />
    };
    return icons[type] || <FileText className="w-4 h-4" />;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      critical: 'bg-gradient-to-r from-red-100 to-pink-100 text-red-800 border border-red-200',
      high: 'bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 border border-orange-200',
      medium: 'bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 border border-yellow-200',
      low: 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border border-gray-200'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  // Funções de execução de testes
  const runTest = async (testId) => {
    try {
      setCurrentRunning(testId);
      setTests(prev => prev.map(t => t.id === testId ? { ...t, status: 'running' } : t));
      
      const test = tests.find(t => t.id === testId);
      addLog(`🚀 Iniciando teste: ${test.name}`, 'info');

      // Simular execução
      const steps = [
        '🔐 Preparando ambiente...',
        '📝 Executando passos...',
        '🔍 Validando resultados...',
        '📸 Capturando evidências...'
      ];

      for (let step of steps) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        addLog(step, 'info');
      }

      // Simular resultado (80% de sucesso)
      const success = Math.random() > 0.2;
      
      if (success) {
        addLog('✅ Teste concluído com sucesso!', 'success');
        showNotification(`Teste ${test.name} passou!`);
      } else {
        addLog('❌ Teste falhou - verificar logs', 'error');
        showNotification(`Teste ${test.name} falhou!`);
      }
      
      // Atualizar teste
      setTests(prev => prev.map(t => t.id === testId ? { 
        ...t, 
        status: 'ready', 
        lastRun: new Date().toLocaleString('pt-BR'),
        success: success,
        duration: `${Math.floor(Math.random() * 5) + 1}m ${Math.floor(Math.random() * 60)}s`
      } : t));

      // Adicionar ao histórico
      setTestHistory(prev => [{
        id: Date.now(),
        testId,
        testName: test.name,
        timestamp: new Date().toLocaleString('pt-BR'),
        success,
        type: test.type,
        duration: `${Math.floor(Math.random() * 5) + 1}m ${Math.floor(Math.random() * 60)}s`
      }, ...prev.slice(0, 49)]);

      setCurrentRunning(null);
    } catch (error) {
      addLog(`❌ Erro: ${error.message}`, 'error');
      setCurrentRunning(null);
    }
  };

  const runAllTests = async () => {
    const filteredTests = getFilteredTests();
    addLog(`🔄 Executando ${filteredTests.length} testes`, 'info');
    
    for (const test of filteredTests) {
      if (test.status === 'ready') {
        await runTest(test.id);
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
    
    addLog('🏁 Execução em lote concluída', 'info');
    showNotification('Todos os testes foram executados!');
  };

  const stopAllTests = () => {
    setCurrentRunning(null);
    setTests(prev => prev.map(t => ({ ...t, status: 'ready' })));
    addLog('⏹️ Execução interrompida', 'warning');
  };

  const exportReport = () => {
    const reportData = {
      timestamp: new Date().toLocaleString('pt-BR'),
      environment: settings.environment,
      summary: getStatistics(),
      tests: tests.map(t => ({
        id: t.id,
        name: t.name,
        type: t.type,
        status: t.success ? 'PASSOU' : 'FALHOU',
        duration: t.duration,
        lastRun: t.lastRun,
        coverage: t.coverage
      }))
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio-sofia-qa-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    addLog('📊 Relatório exportado', 'success');
    showNotification('Relatório exportado com sucesso!');
  };

  const handleTagToggle = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedTags([]);
    setCurrentView('all');
    setShowFilters(false);
  };

  // Dados calculados
  const stats = getStatistics();
  const filteredTests = getFilteredTests();
  const allTags = getAllTags();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-indigo-50/30">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 mb-8">
          {/* Gradiente de fundo */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-indigo-600/10 to-violet-600/10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-400/20 to-transparent rounded-full blur-3xl"></div>
          
          <div className="relative flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-600 flex items-center gap-4 mb-2">
                <div className="p-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl shadow-lg">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                SOFIA QA Hub
              </h1>
              <p className="text-slate-600 text-xl font-medium mb-4">
                Plataforma Inteligente de Automação de Testes
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 w-3 h-3 bg-emerald-500 rounded-full animate-ping opacity-75"></div>
                  </div>
                  <span className="text-emerald-600 font-semibold">Sistema Online</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-purple-600" />
                  <span className="text-purple-600 font-semibold">Testes Seguros</span>
                </div>
                <div className="flex items-center gap-3">
                  <Rocket className="w-5 h-5 text-indigo-600" />
                  <span className="text-indigo-600 font-semibold">Alta Performance</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right bg-gradient-to-r from-purple-100/80 to-indigo-100/80 backdrop-blur-sm rounded-2xl p-6 border border-purple-200/50">
                <p className="text-sm text-slate-600 font-semibold mb-1">Ambiente Ativo</p>
                <p className="font-black text-slate-900 text-lg">{settings.environment.split('.')[0]}</p>
                <div className="w-full bg-purple-200 rounded-full h-1 mt-2">
                  <div className="bg-gradient-to-r from-purple-600 to-indigo-600 h-1 rounded-full w-3/4"></div>
                </div>
              </div>
              <button 
                onClick={() => setShowSettings(true)}
                className="group p-4 text-slate-600 hover:text-purple-600 hover:bg-purple-100/50 rounded-2xl transition-all duration-300 border border-transparent hover:border-purple-200"
                title="Configurações"
              >
                <Settings className="w-7 h-7 group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="group relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 hover:shadow-2xl transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 font-semibold mb-2">Total de Testes</p>
                <p className="text-4xl font-black text-slate-900 mb-3">{stats.total}</p>
                <div className="flex gap-2">
                  <span className="bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-800 px-3 py-1 rounded-full text-xs font-bold border border-purple-200">
                    {stats.automated}A
                  </span>
                  <span className="bg-gradient-to-r from-pink-100 to-rose-100 text-pink-800 px-3 py-1 rounded-full text-xs font-bold border border-pink-200">
                    {stats.manual}M
                  </span>
                  <span className="bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">
                    {stats.hybrid}H
                  </span>
                </div>
              </div>
              <div className="p-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <TestTube className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 hover:shadow-2xl transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 font-semibold mb-2">Taxa de Sucesso</p>
                <p className="text-4xl font-black text-emerald-600 mb-2">{stats.successRate}%</p>
                <p className="text-sm text-slate-500 font-medium">
                  {stats.passed} passou • {stats.failed} falhou
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <Trophy className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 hover:shadow-2xl transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 font-semibold mb-2">Cobertura Média</p>
                <p className="text-4xl font-black text-indigo-600 mb-3">{stats.avgCoverage}%</p>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${stats.avgCoverage}%` }}
                  ></div>
                </div>
              </div>
              <div className="p-4 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 hover:shadow-2xl transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-slate-600 font-semibold mb-2">Execução Ativa</p>
                <p className="text-4xl font-black text-orange-600 mb-2">
                  {currentRunning ? '1' : '0'}
                </p>
                <p className="text-sm text-slate-500 font-medium">
                  {currentRunning ? 'Em execução' : 'Aguardando'}
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <Activity className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Controles */}
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-8 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Botões de Ação */}
            <div className="flex gap-4">
              <button
                onClick={runAllTests}
                disabled={currentRunning !== null}
                className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-bold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <PlayCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Executar Todos
              </button>
              
              {currentRunning && (
                <button
                  onClick={stopAllTests}
                  className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl font-bold hover:from-red-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <StopCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Parar
                </button>
              )}
              
              <button
                onClick={exportReport}
                className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Exportar
              </button>
            </div>

            {/* Filtros de Tipo */}
            <div className="flex gap-3 lg:ml-auto">
              {[
                { key: 'all', label: 'Todos', gradient: 'from-slate-600 to-gray-600' },
                { key: 'automated', label: 'Automatizados', gradient: 'from-purple-600 to-indigo-600' },
                { key: 'manual', label: 'Manuais', gradient: 'from-pink-600 to-rose-600' },
                { key: 'hybrid', label: 'Híbridos', gradient: 'from-emerald-600 to-teal-600' }
              ].map((view) => (
                <button
                  key={view.key}
                  onClick={() => setCurrentView(view.key)}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
                    currentView === view.key
                      ? `bg-gradient-to-r ${view.gradient} text-white shadow-lg`
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </div>

          {/* Busca e Filtros */}
          <div className="flex flex-col lg:flex-row gap-4 mt-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar testes por nome, descrição ou tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm font-medium placeholder-slate-400"
              />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
                showFilters || selectedTags.length > 0
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              <Filter className="w-5 h-5" />
              Filtros
              {selectedTags.length > 0 && (
                <span className="bg-white/20 text-xs px-2 py-1 rounded-full font-bold">
                  {selectedTags.length}
                </span>
              )}
            </button>
          </div>

          {/* Tags */}
          {showFilters && (
            <div className="mt-6 p-6 bg-gradient-to-r from-slate-50 to-purple-50/50 rounded-2xl border border-slate-200">
              <p className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                <Code className="w-4 h-4" />
                Filtrar por Tags:
              </p>
              <div className="flex flex-wrap gap-3">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => handleTagToggle(tag)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:-translate-y-1 ${
                      selectedTags.includes(tag)
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-sm'
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Lista de Testes */}
        <div className="space-y-6 mb-8">
          {filteredTests.map((test) => (
            <div
              key={test.id}
              className="group relative overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative p-8">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <h3 className="text-xl font-black text-slate-900">{test.name}</h3>
                      <div className="flex gap-3">
                        <span className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-2 ${getTypeColor(test.type)}`}>
                          {getTypeIcon(test.type)}
                          <span className="capitalize">{test.type}</span>
                        </span>
                        <span className={`px-3 py-1 rounded-xl text-xs font-bold ${getPriorityColor(test.priority)}`}>
                          {test.priority.toUpperCase()}
                        </span>
                        <span className="px-3 py-1 rounded-xl text-xs font-bold bg-gradient-to-r from-slate-100 to-gray-100 text-slate-800 border border-slate-200">
                          {test.coverage}% cobertura
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-slate-600 mb-4 font-medium">{test.description}</p>
                    
                    <div className="flex items-center gap-6 text-sm text-slate-500 font-medium">
                      <span>Última execução: {test.lastRun}</span>
                      <span>Duração: {test.duration}</span>
                    </div>

                    {/* Tags */}
                    {test.tags && test.tags.length > 0 && (
                      <div className="flex gap-2 mt-4">
                        {test.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-gradient-to-r from-slate-100 to-purple-100/50 text-slate-600 text-xs rounded-lg font-semibold border border-slate-200"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4 ml-8">
                    <div className={`flex items-center gap-3 ${getStatusColor(test.status, test.success)}`}>
                      {getStatusIcon(test.status, test.success)}
                      <span className="font-bold text-sm">
                        {test.status === 'running' ? 'Executando' : 
                         test.success === false ? 'Falhou' : 'Passou'}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => runTest(test.id)}
                      disabled={test.status === 'running' || currentRunning !== null}
                      className="group/btn p-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                      title="Executar teste"
                    >
                      <Play className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                    </button>
                    
                    <button
                      onClick={() => setExpandedTest(expandedTest === test.id ? null : test.id)}
                      className="group/btn p-3 bg-gradient-to-r from-slate-600 to-gray-600 text-white rounded-xl hover:from-slate-700 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                      title="Ver detalhes"
                    >
                      {expandedTest === test.id ? 
                        <ChevronDown className="w-5 h-5 group-hover/btn:scale-110 transition-transform" /> : 
                        <ChevronRight className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                      }
                    </button>
                  </div>
                </div>

                {/* Detalhes Expandidos */}
                {expandedTest === test.id && (
                  <div className="mt-8 pt-8 border-t border-slate-200">
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Passos Automatizados */}
                      {test.automatedSteps.length > 0 && (
                        <div>
                          <h4 className="font-black text-slate-900 mb-4 flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg">
                              <Bot className="w-5 h-5 text-white" />
                            </div>
                            Passos Automatizados
                          </h4>
                          <div className="space-y-3">
                            {test.automatedSteps.map((step, index) => (
                              <div key={index} className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200">
                                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                                  {index + 1}
                                </div>
                                <span className="text-sm text-slate-700 font-medium">{step}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Passos Manuais */}
                      {test.manualSteps.length > 0 && (
                        <div>
                          <h4 className="font-black text-slate-900 mb-4 flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-r from-pink-600 to-rose-600 rounded-lg">
                              <MousePointer className="w-5 h-5 text-white" />
                            </div>
                            Passos Manuais
                          </h4>
                          <div className="space-y-3">
                            {test.manualSteps.map((step, index) => (
                              <div key={index} className="flex items-center gap-4 p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl border border-pink-200">
                                <div className="w-8 h-8 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                                  {index + 1}
                                </div>
                                <span className="text-sm text-slate-700 font-medium">{step}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Evidências */}
                    {test.evidence && test.evidence.length > 0 && (
                      <div className="mt-6">
                        <h4 className="font-black text-slate-900 mb-4 flex items-center gap-3">
                          <div className="p-2 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg">
                            <Camera className="w-5 h-5 text-white" />
                          </div>
                          Evidências
                        </h4>
                        <div className="flex gap-3">
                          {test.evidence.map((evidence, index) => (
                            <span
                              key={index}
                              className="px-4 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 rounded-xl text-sm font-semibold flex items-center gap-2 border border-emerald-200"
                            >
                              <FileText className="w-4 h-4" />
                              {evidence}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredTests.length === 0 && (
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-16 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3">Nenhum teste encontrado</h3>
              <p className="text-slate-600 mb-6 font-medium">
                {searchTerm || selectedTags.length > 0 
                  ? 'Tente ajustar os filtros de busca para encontrar os testes desejados.'
                  : 'Não há testes disponíveis no momento.'
                }
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Limpar Filtros
              </button>
            </div>
          )}
        </div>

        {/* Logs e Histórico */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Logs */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden">
            <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-purple-50/50">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg">
                    <Activity className="w-6 h-6 text-white" />
                  </div>
                  Logs em Tempo Real
                </h2>
                <button
                  onClick={() => setLogs([])}
                  className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm hover:bg-slate-200 transition-all font-semibold"
                >
                  Limpar
                </button>
              </div>
            </div>
            <div className="h-96 overflow-y-auto p-6 space-y-3">
              {logs.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-gradient-to-r from-slate-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-500 font-semibold">Nenhum log disponível</p>
                  <p className="text-slate-400 text-sm mt-2">Execute um teste para ver os logs em tempo real</p>
                </div>
              ) : (
                logs.map((log) => (
                  <div
                    key={log.id}
                    className={`p-4 rounded-xl border-l-4 shadow-sm ${
                      log.type === 'success' ? 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-500' :
                      log.type === 'error' ? 'bg-gradient-to-r from-red-50 to-pink-50 border-red-500' :
                      log.type === 'warning' ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-500' :
                                            'bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-500'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <p className={`text-sm font-semibold ${
                        log.type === 'success' ? 'text-emerald-800' :
                        log.type === 'error' ? 'text-red-800' :
                        log.type === 'warning' ? 'text-yellow-800' :
                        'text-purple-800'
                      }`}>
                        {log.message}
                      </p>
                      <span className="text-xs text-slate-500 ml-4 font-mono bg-white/50 px-2 py-1 rounded">
                        {log.timestamp}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Histórico */}
          <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden">
            <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-purple-50/50">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                Histórico de Execuções
              </h2>
            </div>
            <div className="h-96 overflow-y-auto p-6 space-y-4">
              {testHistory.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-gradient-to-r from-slate-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-500 font-semibold">Nenhuma execução registrada</p>
                  <p className="text-slate-400 text-sm mt-2">Execute testes para ver o histórico completo</p>
                </div>
              ) : (
                testHistory.map((execution) => (
                  <div
                    key={execution.id}
                    className="p-4 bg-gradient-to-r from-slate-50 to-purple-50/30 rounded-xl border border-slate-200 hover:from-slate-100 hover:to-purple-50/50 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{execution.testName}</h4>
                        <p className="text-xs text-slate-500 mt-1 font-medium">{execution.timestamp}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${
                          execution.success ? 'bg-emerald-500' : 'bg-red-500'
                        } shadow-sm`}></div>
                        <span className={`text-sm font-bold ${
                          execution.success ? 'text-emerald-600' : 'text-red-600'
                        }`}>
                          {execution.success ? 'Passou' : 'Falhou'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-lg font-semibold ${getTypeColor(execution.type)}`}>
                          {execution.type}
                        </span>
                        <span className="flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3" />
                          {execution.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Modal de Configurações */}
        {showSettings && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/50">
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl shadow-lg">
                      <Settings className="w-8 h-8 text-white" />
                    </div>
                    Configurações Avançadas
                  </h2>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-2xl transition-all duration-300"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-8">
                  {/* Ambiente */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3">
                      Ambiente de Teste
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type="text"
                        value={settings.environment}
                        onChange={(e) => setSettings(prev => ({ ...prev, environment: e.target.value }))}
                        className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm font-medium"
                        placeholder="dev-sofia.cloud.gpnet.com.br"
                      />
                    </div>
                  </div>

                  {/* Timeout */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3">
                      Timeout (milissegundos)
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type="number"
                        value={settings.timeout}
                        onChange={(e) => setSettings(prev => ({ ...prev, timeout: parseInt(e.target.value) || 30000 }))}
                        className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm font-medium"
                        min="1000"
                        step="1000"
                      />
                    </div>
                  </div>

                  {/* Tentativas */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3">
                      Tentativas de Retry
                    </label>
                    <div className="relative">
                      <RefreshCw className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type="number"
                        value={settings.retryAttempts}
                        onChange={(e) => setSettings(prev => ({ ...prev, retryAttempts: parseInt(e.target.value) || 3 }))}
                        className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm font-medium"
                        min="0"
                        max="10"
                      />
                    </div>
                  </div>

                  {/* Configurações Toggle */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-6 bg-gradient-to-r from-slate-50 to-purple-50/30 rounded-2xl border border-slate-200">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl">
                          <Camera className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">Screenshot ao Falhar</p>
                          <p className="text-sm text-slate-600 font-medium">Capturar tela automaticamente em caso de falha</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSettings(prev => ({ ...prev, screenshotOnFailure: !prev.screenshotOnFailure }))}
                        className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                          settings.screenshotOnFailure ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-slate-300'
                        }`}
                      >
                        <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-all duration-300 ${
                          settings.screenshotOnFailure ? 'left-8' : 'left-1'
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gradient-to-r from-slate-50 to-purple-50/30 rounded-2xl border border-slate-200">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl">
                          <Bell className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">Notificações</p>
                          <p className="text-sm text-slate-600 font-medium">Receber notificações do sistema</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSettings(prev => ({ ...prev, notifications: !prev.notifications }))}
                        className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                          settings.notifications ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-slate-300'
                        }`}
                      >
                        <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-all duration-300 ${
                          settings.notifications ? 'left-8' : 'left-1'
                        }`}></div>
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gradient-to-r from-slate-50 to-purple-50/30 rounded-2xl border border-slate-200">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-gradient-to-r from-orange-600 to-amber-600 rounded-xl">
                          <Zap className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">Execução Paralela</p>
                          <p className="text-sm text-slate-600 font-medium">Executar múltiplos testes simultaneamente</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSettings(prev => ({ ...prev, parallelExecution: !prev.parallelExecution }))}
                        className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                          settings.parallelExecution ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-slate-300'
                        }`}
                      >
                        <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg transition-all duration-300 ${
                          settings.parallelExecution ? 'left-8' : 'left-1'
                        }`}></div>
                      </button>
                    </div>
                  </div>

                  {/* Máximo de Testes Paralelos */}
                  {settings.parallelExecution && (
                    <div className="animate-fadeIn">
                      <label className="block text-sm font-bold text-slate-700 mb-3">
                        Máximo de Testes Paralelos
                      </label>
                      <div className="relative">
                        <Cpu className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                          type="number"
                          value={settings.maxParallelTests}
                          onChange={(e) => setSettings(prev => ({ ...prev, maxParallelTests: parseInt(e.target.value) || 3 }))}
                          className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80 backdrop-blur-sm font-medium"
                          min="1"
                          max="10"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Botões */}
                <div className="flex gap-4 mt-10 pt-8 border-t border-slate-200">
                  <button
                    onClick={() => {
                      addLog('⚙️ Configurações salvas com sucesso', 'success');
                      showNotification('Configurações atualizadas!');
                      setShowSettings(false);
                    }}
                    className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-bold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <Download className="w-5 h-5" />
                    Salvar Configurações
                  </button>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="px-6 py-4 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all duration-300 border border-slate-200"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;

