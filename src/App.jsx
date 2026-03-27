import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BrainCircuit, 
  Wrench, 
  Database, 
  Cpu,
  Lightbulb,
  Network,
  Settings,
  Activity,
  Menu,
  ChevronRight,
  BookOpen,
  User,
  Star,
  Share2
} from 'lucide-react';
import './App.css';
import AgentDiagram from './AgentDiagram';

const MOCK_DATA = [
  {
    id: 'architecture',
    title: 'Arquitetura Interativa',
    subtitle: 'Navegue visualmente pelo Ecossistema de um Agente',
    icon: Share2,
    content: (
      <>
        <p>Entenda como o "cérebro" (LLM) se conecta a diferentes módulos de habilidades, ferramentas e ambientes.</p>
        <p><i><strong>Passe o mouse</strong> sobre os nós abaixo para visualizar o fluxo de dados:</i></p>
        <AgentDiagram />
      </>
    )
  },
  {
    id: 'agents',
    title: 'Agentes de IA',
    subtitle: 'Sistemas autônomos que percebem e agem no ambiente',
    icon: BrainCircuit,
    content: (
      <>
        <h3>O que são Agentes de IA?</h3>
        <p>Imagine um programa de computador que não apenas "responde" a perguntas, mas decide de forma autônoma quais passos tomar para atingir um objetivo. Isso é um Agente de IA!</p>
        <p>Diferente dos LLMs tradicionais (como o ChatGPT na sua versão mais básica), que atuam apenas como um sistema de "pergunta e resposta", os Agentes possuem as seguintes características fundamentais:</p>
        
        <div className="feature-list">
          <div className="feature-item">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><BookOpen className="feature-icon" size={20} /> Autonomia</h4>
            <p>Eles tomam decisões sem necessidade de intervenção humana a cada passo.</p>
          </div>
          <div className="feature-item">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Settings className="feature-icon" size={20} /> Capacidade de Ação</h4>
            <p>Eles usam ferramentas para alterar o mundo ao seu redor (ex: rodar código, enviar e-mails).</p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'tools',
    title: 'Tools (Ferramentas)',
    subtitle: 'As "Mãos" do seu Agente de Inteligência Artificial',
    icon: Wrench,
    content: (
      <>
        <h3>Por que um Agente precisa de Tools?</h3>
        <p>Apenas com um LLM (como o GPT-4), a IA está presa em uma "caixa". Ela só tem conhecimento até a data do seu treinamento e não pode interferir no mundo real.</p>
        <p><strong>Tools (Ferramentas)</strong> são funções de código ou APIs que o LLM pode chamar. Quando o Agente decide que não tem a informação ou não pode fazer algo nativamente, ele aciona uma "Tool".</p>
        
        <h3>Exemplos Práticos:</h3>
        <ul>
          <li><strong>Web Search Tool:</strong> Permite ao Agente buscar notícias em tempo real.</li>
          <li><strong>Python REPL Tool:</strong> Permite ao Agente escrever e executar código em Python para gerar gráficos de dados.</li>
          <li><strong>Database Tool:</strong> Permite realizar consultas complexas (SQL) direto no banco de dados da empresa.</li>
        </ul>
      </>
    )
  },
  {
    id: 'rag',
    title: 'RAG',
    subtitle: 'Retrieval-Augmented Generation',
    icon: Database,
    content: (
      <>
        <h3>Evitando "Alucinações" nos Dados Corporativos</h3>
        <p>O RAG (Geração Aumentada por Recuperação) é a técnica mais poderosa hoje para fazer a IA responder com base em documentos internos da sua empresa, e não de forma genérica.</p>
        
        <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1.5rem', background: 'rgba(255,255,255,0.05)' }}>
          <h4 style={{ color: 'var(--accent-primary)', marginBottom: '1rem' }}>Como funciona o passo a passo?</h4>
          <ol style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><strong>Indexação:</strong> Seus PDFs, relatórios e bases são quebrados em pedaços pequenos (chunks) e transformados em vetores (Embeddings).</li>
            <li><strong>Recuperação (Retrieval):</strong> O usuário faz uma pergunta, e o sistema busca os 5 parágrafos mais relevantes no banco de dados vetorial.</li>
            <li><strong>Geração:</strong> O LLM lê apenas esses parágrafos e responde de forma exata: "Com base no relatório de 2023, as vendas foram X".</li>
          </ol>
        </div>
      </>
    )
  },
  {
    id: 'memory',
    title: 'Memória',
    subtitle: 'Curto vs Longo Prazo na IA',
    icon: Cpu,
    content: (
      <>
        <h3>O Diferencial que gera Personalização</h3>
        <p>Um contexto estático logo vira um problema. Para um Agente evoluir no relacionamento com o usuário, ele precisa se lembrar do que foi falado.</p>
        
        <div className="feature-list">
          <div className="feature-item glass-panel">
            <h4>Memória de Curto Prazo</h4>
            <p>Trata-se do histórico da conversa atual. O LLM tem um "Context Window" (Janela de Contexto). É como a memória RAM: temporária e limitada. Foca no que acabou de ser dito há minutos.</p>
          </div>
          <div className="feature-item glass-panel">
            <h4>Memória de Longo Prazo</h4>
            <p>Para não estourar o limite de tokens, guardamos um resumo das interações em um Banco de Dados Externo. É como o "HD" ou "SSD" do Agente. Se você falou sobre "Alergia a amendoim" há 3 meses, o Agente recupera isso via banco vetorial quando for sugerir receitas.</p>
          </div>
        </div>
      </>
    )
  },
  {
    id: 'skills',
    title: 'Skills',
    subtitle: 'Módulos Específicos de Habilidade',
    icon: Lightbulb,
    content: (
      <>
        <h3>Evoluindo a inteligência</h3>
        <p>Skills são "Habilidades" ou conjuntos de prompts + ferramentas que podem ser plugados ou não no Agente, tornando-o expert em certo domínio de repente.</p>
        <p>Por exemplo, você tem um Agente Assistente Virtual Genérico. Se você acoplar a <strong>"Skill de DBA"</strong>, ele de repente entende profundamente as regras de estruturação de banco de dados, sabe construir DDLs pesadas, e tem guidelines específicos.</p>
        <p>Skills previnem que o "System Prompt" inicial do LLM fique gigantesco. Através da arquitetura de roteamento (Router Pattern), injeta-se a "Skill" certa para o trabalho certo.</p>
      </>
    )
  },
  {
    id: 'mcp',
    title: 'MCP',
    subtitle: 'Model Context Protocol',
    icon: Network,
    content: (
      <>
        <h3>A Revolução na Conexão LLM-Dados</h3>
        <p>O <strong>Model Context Protocol (MCP)</strong> é um padrão de código aberto, recém-introduzido para resolver um grande problema: como conectar de modo seguro e escalável grandes modelos de linguagem às ferramentas de desenvolvedor e dados corporativos locais.</p>
        
        <div style={{ marginTop: '1.5rem', color: '#CBD5E1' }}>
          <h4>Porque é incrível?</h4>
          <ul>
            <li>Cria uma interface universal (como se fosse um "USB Type-C" para conectar IAs e Bancos de Dados locais).</li>
            <li>Resolve a dor de cabeça de integrar credenciais repetidas.</li>
            <li>Agentes em IDEs (Cursor, VS-Code, Claude Desktop) usam MCP servers para ler seus repositórios Postgres, ver SLAs no Datadog, ou pesquisar wikis automaticamente sem expor os dados à internet.</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'mlops',
    title: 'MLOps',
    subtitle: 'Machine Learning Operations',
    icon: Activity,
    content: (
      <>
        <h3>A Engenharia por trás do Algoritmo</h3>
        <p>Construir um modelo no Jupyter Notebook é fácil. Difícil é colocar isso em Produção para milhares de usuários com segurança. Aí entra o MLOps!</p>
        <p>MLOps une Desenvolvimento (Dev), Operação (Ops) e Dados (Data). Ele visa a automação e monitoração de todos os passos de construção de sistemas em IA.</p>
        
        <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem', borderLeft: '4px solid var(--accent-tertiary)' }}>
          <p style={{ margin: 0 }}><strong>Pilares:</strong></p>
          <ul style={{ marginBottom: 0 }}>
            <li>Integração Contínua (CI): Testar o código e testar os dados.</li>
            <li>Entrega Contínua (CD): Deploy do modelo de inferência (API de produção).</li>
            <li>Monitoramento (CT - Continuous Training): Avisar quando o modelo entra em "Data Drift" ou perde precisão.</li>
          </ul>
        </div>
      </>
    )
  },
  {
    id: 'llmops',
    title: 'LLMOps',
    subtitle: 'Large Language Model Operations',
    icon: User,
    content: (
      <>
        <h3>O MLOps dos Modelos Fundacionais</h3>
        <p>Se MLOps gerencia modelos clássicos (como prever fraudes), o <strong>LLMOps</strong> foca exclusivamente no ciclo de vida de Grandes Modelos de Linguagem (como o ChatGPT) e suas aplicações.</p>
        
        <p>Trabalhar com LLMs envolve desafios totalmente novos que a engenharia de dados e infraestrutura precisam se atentar:</p>
        <ul>
          <li><strong>Gestão de Prompts (Prompt Engineering):</strong> Versionar dezenas de prompts sistêmicos é tão importante quanto versionar código-fonte.</li>
          <li><strong>Controle de Custo e Tokens:</strong> Monitorar exatamente quanto custa cada requisição de Agente à API do OpenAI/Anthropic para não ter surpresas no faturamento.</li>
          <li><strong>Fine-Tuning e RLFH:</strong> O ajuste fino com base no feedback humano (Reinforcement Learning from Human Feedback) é a chave para moldar o tom e o estilo específico do modelo para a sua empresa.</li>
          <li><strong>Guardrails de Segurança:</strong> Ferramentas para evitar vazamento de dados confidenciais (PII) e bloquear ataques como <i>Prompt Injection</i> antes de chegar nas suas APIs.</li>
        </ul>
      </>
    )
  },
  {
    id: 'genaiops',
    title: 'GenAIOps',
    subtitle: 'Generative AI Operations',
    icon: Star,
    content: (
      <>
        <h3>A Evolução do LLMOps</h3>
        <p>Enquanto o LLMOps foca no ciclo de vida de modelos de texto (LLMs), o <strong>GenAIOps</strong> é o guarda-chuva maior que operacionaliza sistemas <strong>multimodais e agentes complexos</strong> em produção.</p>
        <p>Aqui, a equipe de dados lida com arquiteturas de orquestração inteiras (vários Agentes conversando entre si) e não apenas com a latência de um único modelo.</p>
        
        <div className="feature-list">
          <div className="feature-item glass-panel">
            <h4>Avaliação (Evals) Complexa</h4>
            <p>Como testar se um pipeline RAG ou um Agente tomou a melhor decisão? Em GenAIOps, usamos o conceito de <strong>LLM-as-a-Judge</strong> (usar um LLM superior para avaliar as respostas do sistema em produção).</p>
          </div>
          <div className="feature-item glass-panel">
            <h4>Observabilidade de Agentes</h4>
            <p>Você precisa rastrear não apenas a resposta final, mas o raciocínio intermediário (Thought Process), as Tools que foram chamadas, e as falhas de API no caminho (usando ferramentas como LangSmith ou Phoenix).</p>
          </div>
        </div>
      </>
    )
  }
];

function App() {
  const [activeTabId, setActiveTabId] = useState(MOCK_DATA[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeData = MOCK_DATA.find(d => d.id === activeTabId) || MOCK_DATA[0];
  const IconComponent = activeData.icon;

  const handleTabClick = (id) => {
    setActiveTabId(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="app-container">
      {/* Dynamic Background Blobs */}
      <div className="bg-blobs">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
        <div className="blob-3"></div>
      </div>

      {/* Mobile Toggle Button */}
      <button 
        className="mobile-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <Menu size={24} />
      </button>

      {/* Sidebar Navigation */}
      <aside className={`sidebar glass-panel ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="logo">
          <div className="logo-icon">
            <BrainCircuit size={28} />
          </div>
          <span>Agentes AI Class</span>
        </div>

        <nav>
          <ul className="nav-links">
            {MOCK_DATA.map((item) => {
              const ItemIcon = item.icon;
              return (
                <li key={item.id} className="nav-item">
                  <button 
                    className={`nav-btn ${activeTabId === item.id ? 'active' : ''}`}
                    onClick={() => handleTabClick(item.id)}
                  >
                    <ItemIcon className="icon" size={20} />
                    {item.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="header" style={{ marginBottom:  activeTabId ? '2rem' : '4rem'}}>
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="badge">
              <Activity size={16} /> Para Profissionais de Dados
            </div>
            <h1 className="title">
              Arquitetura de <br/><span className="gradient-text">Agentes Cognitivos</span>
            </h1>
            <p className="subtitle">
              Um guia didático acelerado focado em aplicações práticas e modernas de modelos fundacionais na engenharia de dados e operações.
            </p>
          </motion.div>
        </header>

        {/* Dynamic Detail Panel using Framer Motion */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTabId}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="detail-section glass-panel"
          >
            <div className="content-box">
              <div className="detail-header">
                <div className="detail-icon">
                  <IconComponent size={32} />
                </div>
                <div>
                  <h2 className="detail-title gradient-text">{activeData.title}</h2>
                  <p className="detail-subtitle">{activeData.subtitle}</p>
                </div>
              </div>
              
              <div style={{ marginTop: '2rem' }}>
                {activeData.content}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
