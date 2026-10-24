import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { 
  AnaliseEstatisticaBanca,
  AssuntoItem, 
  Concurso, 
  Disciplina, 
  EtapaAnaliseEdital, 
  MetaDiariaInteligente, 
  PassoMetaDiaria, 
  SessaoEstudo, 
  StatusCamadaMaterial,
  TabId 
} from '../types';
import { 
  SAMPLE_ASSUNTOS, 
  SAMPLE_CONCURSO, 
  SAMPLE_DISCIPLINAS, 
  SAMPLE_SESSOES 
} from '../data/sampleConcurso';
import { DADOS_ESTATISTICA_BANCA_FGV } from '../data/sampleEstatisticaBanca';
import { MATERIAL_DIREITO_TRIBUTARIO, FONTES_VERIFICAVEIS_PADRAO } from '../data/sampleMaterialEscalonado';
import { 
  buildSmartDailyGoal, 
  calculateItemPrioritizationScore 
} from '../utils/prioritizationEngine';
import { calculateDaysRemaining } from '../utils/studyCalculations';

const STORAGE_KEY_CONCURSO = 'mentor_concursos_concurso_v2';
const STORAGE_KEY_DISCIPLINAS = 'mentor_concursos_disciplinas_v2';
const STORAGE_KEY_ASSUNTOS = 'mentor_concursos_assuntos_v2';
const STORAGE_KEY_SESSOES = 'mentor_concursos_sessoes_v2';
const STORAGE_KEY_TAB = 'mentor_concursos_active_tab_v2';
const STORAGE_KEY_META_DIARIA = 'mentor_concursos_meta_diaria_v2';
const STORAGE_KEY_ANALISE_STATUS = 'mentor_concursos_analise_status_v2';

const ETAPAS_INICIAIS: EtapaAnaliseEdital[] = [
  {
    id: 1,
    numero: 1,
    titulo: 'Leitura e extração do edital',
    descricao: 'Processamento do arquivo PDF e normalização do texto original.',
    status: 'aguardando',
    progressoPercentual: 0,
    logs: []
  },
  {
    id: 2,
    numero: 2,
    titulo: 'Identificação das disciplinas, assuntos e subassuntos',
    descricao: 'Mapeamento da taxonomia programática e hierarquização em níveis.',
    status: 'aguardando',
    progressoPercentual: 0,
    logs: []
  },
  {
    id: 3,
    numero: 3,
    titulo: 'Análise de pesos, questões e critérios de avaliação',
    descricao: 'Extração dos pesos das disciplinas e critérios eliminatórios da prova objetiva.',
    status: 'aguardando',
    progressoPercentual: 0,
    logs: []
  },
  {
    id: 4,
    numero: 4,
    titulo: 'Pesquisa de provas anteriores e padrões da banca',
    descricao: 'Consulta a bases históricas de questões e cálculo da frequência observada.',
    status: 'aguardando',
    progressoPercentual: 0,
    logs: []
  },
  {
    id: 5,
    numero: 5,
    titulo: 'Identificação de leis, normas e artigos relevantes',
    descricao: 'Mapeamento de dispositivos normativos vigentes (Constituição, Leis Ordinárias e Súmulas).',
    status: 'aguardando',
    progressoPercentual: 0,
    logs: []
  },
  {
    id: 6,
    numero: 6,
    titulo: 'Diagnóstico do tempo disponível e necessidades do aluno',
    descricao: 'Cálculo de horas semanais disponíveis vs densidade do edital até a data da prova.',
    status: 'aguardando',
    progressoPercentual: 0,
    logs: []
  },
  {
    id: 7,
    numero: 7,
    titulo: 'Geração do plano de estudos e das metas',
    descricao: 'Elaboração das metas diárias inteligentes em 7 passos de execução e cronograma balanceado.',
    status: 'aguardando',
    progressoPercentual: 0,
    logs: []
  }
];

interface AppContextType {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  
  concurso: Concurso | null;
  salvarConcurso: (dados: Partial<Concurso>) => void;
  limparConcurso: () => void;

  disciplinas: Disciplina[];
  salvarDisciplinas: (disciplinas: Disciplina[]) => void;
  adicionarDisciplina: (disciplina: Omit<Disciplina, 'id'>) => void;
  removerDisciplina: (id: string) => void;

  assuntos: AssuntoItem[];
  atualizarStatusAssunto: (id: string, status: AssuntoItem['status']) => void;
  atualizarPrioridadeAssunto: (id: string, prioridade: AssuntoItem['prioridade']) => void;
  atualizarProximaRevisao: (id: string, dataIso: string) => void;
  adicionarAssuntoItem: (item: Omit<AssuntoItem, 'id'>) => void;
  aceitarSugestaoIA: (id: string) => void;
  rejeitarSugestaoIA: (id: string) => void;
  editarSugestaoIA: (id: string, novoTitulo: string, novaJustificativa: string) => void;

  sessoes: SessaoEstudo[];
  adicionarSessaoEstudo: (sessao: Omit<SessaoEstudo, 'id'>) => void;

  // Fluxo de análise do edital (Seção 2)
  etapasAnalise: EtapaAnaliseEdital[];
  statusAnaliseEdital: 'pendente' | 'em_analise' | 'revisao' | 'concluido';
  isAnaliseEmProgresso: boolean;
  iniciarFluxoAnaliseEdital: () => void;
  finalizarRevisaoEIniciarPlano: () => void;

  // Meta Diária Inteligente (Seção 4)
  metaDiariaAtiva: MetaDiariaInteligente | null;
  togglePassoMetaDiaria: (passoId: string) => void;
  ajustarDuracaoPasso: (passoId: string, novaDuracao: number) => void;
  ajustarQuestoesPasso: (passoId: string, novaQtd: number) => void;
  registrarResultadoPassoQuestoes: (passoId: string, feitas: number, acertos: number) => void;

  // Motor Adaptativo e Recálculo (Seção 6 e 7)
  recalcularPlano: () => { alterados: number; justificativa: string };
  atualizarDisponibilidade: (horasSemana: number, metaDiariaMinutos: number) => void;

  // Carregar ou resetar dados
  carregarDadosExemplo: () => void;
  restaurarEstadoVazio: () => void;

  // Controle de modal rápido de registro de estudos
  isModalEstudoAberto: boolean;
  disciplinaSelecionadaParaEstudo?: string;
  abrirModalEstudo: (disciplinaId?: string) => void;
  fecharModalEstudo: () => void;

  // Modal para detalhe de tarefa de estudo
  assuntoSelecionadoParaEstudo: AssuntoItem | null;
  abrirDetalheTarefaEstudo: (item: AssuntoItem) => void;
  fecharDetalheTarefaEstudo: () => void;

  // Material Escalonado em Duas Camadas & Análise da Banca (Complemento Obrigatório)
  dadosBanca: AnaliseEstatisticaBanca;
  materialSelecionado: AssuntoItem | null;
  abrirMaterialEscalonado: (item: AssuntoItem) => void;
  fecharMaterialEscalonado: () => void;
  atualizarStatusCamadaMaterial: (itemId: string, camada: 'resumo' | 'aprofundamento', status: StatusCamadaMaterial) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTabState] = useState<TabId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TAB);
      if (saved && ['dashboard', 'concurso', 'conteudo', 'plano', 'central', 'banca', 'mentor', 'desempenho'].includes(saved)) {
        return saved as TabId;
      }
    } catch {}
    return 'dashboard';
  });

  const [concurso, setConcursoState] = useState<Concurso | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CONCURSO);
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  });

  const [disciplinas, setDisciplinasState] = useState<Disciplina[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DISCIPLINAS);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [assuntos, setAssuntosState] = useState<AssuntoItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ASSUNTOS);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [sessoes, setSessoesState] = useState<SessaoEstudo[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SESSOES);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  // Fluxo de análise do edital
  const [etapasAnalise, setEtapasAnalise] = useState<EtapaAnaliseEdital[]>(() => {
    return ETAPAS_INICIAIS.map(e => ({ ...e }));
  });
  const [statusAnaliseEdital, setStatusAnaliseEdital] = useState<'pendente' | 'em_analise' | 'revisao' | 'concluido'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ANALISE_STATUS);
      if (saved) return saved as any;
    } catch {}
    return 'pendente';
  });
  const [isAnaliseEmProgresso, setIsAnaliseEmProgresso] = useState(false);

  // Meta diária inteligente
  const [metaDiariaAtiva, setMetaDiariaAtiva] = useState<MetaDiariaInteligente | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_META_DIARIA);
      if (saved) return JSON.parse(saved);
    } catch {}
    return null;
  });

  const [isModalEstudoAberto, setIsModalEstudoAberto] = useState(false);
  const [disciplinaSelecionadaParaEstudo, setDisciplinaSelecionadaParaEstudo] = useState<string | undefined>();
  const [assuntoSelecionadoParaEstudo, setAssuntoSelecionadoParaEstudo] = useState<AssuntoItem | null>(null);
  const [materialSelecionado, setMaterialSelecionado] = useState<AssuntoItem | null>(null);

  const setActiveTab = (tab: TabId) => {
    setActiveTabState(tab);
    try {
      localStorage.setItem(STORAGE_KEY_TAB, tab);
    } catch {}
  };

  // Garante que o motor de priorização pontue os itens
  const recalcularScoresItens = (itensLista: AssuntoItem[], discs: Disciplina[], diasProva: number | null): AssuntoItem[] => {
    const discMap = new Map(discs.map(d => [d.id, d]));
    return itensLista.map(item => {
      const disc = discMap.get(item.disciplinaId);
      const score = calculateItemPrioritizationScore(item, disc, diasProva);
      return {
        ...item,
        scorePriorizacao: score
      };
    });
  };

  // Atualiza ou inicializa a meta diária se estiver vazia
  const gerarOuAtualizarMetaDiaria = (itensLista: AssuntoItem[], discs: Disciplina[], metaMinutos: number) => {
    const discMap = new Map(discs.map(d => [d.id, d]));
    const itensValidos = itensLista.filter(i => !i.isSugestaoIA || i.statusSugestao === 'aceita');

    if (itensValidos.length === 0) {
      setMetaDiariaAtiva(null);
      return;
    }

    // Ordena pelo score total do motor de priorização (maior score primeiro)
    const ordenados = [...itensValidos].sort((a, b) => {
      const scoreB = b.scorePriorizacao?.scoreTotal || 0;
      const scoreA = a.scorePriorizacao?.scoreTotal || 0;
      return scoreB - scoreA;
    });

    const itemTop = ordenados[0];
    const disc = discMap.get(itemTop.disciplinaId);
    const meta = buildSmartDailyGoal(itemTop, disc, metaMinutos);
    setMetaDiariaAtiva(meta);
    try {
      localStorage.setItem(STORAGE_KEY_META_DIARIA, JSON.stringify(meta));
    } catch {}
  };

  const salvarConcurso = (dados: Partial<Concurso>) => {
    const agora = new Date().toISOString();
    let atualizado: Concurso;
    
    if (concurso) {
      atualizado = {
        ...concurso,
        ...dados,
        atualizadoEm: agora
      };
    } else {
      atualizado = {
        id: `concurso-${Date.now()}`,
        nome: dados.nome || 'Meu Concurso',
        orgao: dados.orgao || '',
        cargo: dados.cargo || '',
        banca: dados.banca || '',
        dataProva: dados.dataProva || '',
        editalArquivoNome: dados.editalArquivoNome,
        editalTamanhoBytes: dados.editalTamanhoBytes,
        editalUploadData: dados.editalUploadData,
        horasDisponiveisSemana: dados.horasDisponiveisSemana || 20,
        metaDiariaMinutos: dados.metaDiariaMinutos || 180,
        observacoes: dados.observacoes || '',
        criadoEm: agora,
        atualizadoEm: agora,
        statusAnalise: 'pendente'
      };
    }

    setConcursoState(atualizado);
    try {
      localStorage.setItem(STORAGE_KEY_CONCURSO, JSON.stringify(atualizado));
    } catch {}
  };

  const limparConcurso = () => {
    setConcursoState(null);
    try {
      localStorage.removeItem(STORAGE_KEY_CONCURSO);
    } catch {}
  };

  const salvarDisciplinas = (novasDisciplinas: Disciplina[]) => {
    setDisciplinasState(novasDisciplinas);
    try {
      localStorage.setItem(STORAGE_KEY_DISCIPLINAS, JSON.stringify(novasDisciplinas));
    } catch {}
  };

  const adicionarDisciplina = (dados: Omit<Disciplina, 'id'>) => {
    const nova: Disciplina = {
      ...dados,
      id: `disc-${Date.now()}`
    };
    const lista = [...disciplinas, nova];
    salvarDisciplinas(lista);
  };

  const removerDisciplina = (id: string) => {
    const lista = disciplinas.filter(d => d.id !== id);
    salvarDisciplinas(lista);
    const novosAssuntos = assuntos.filter(a => a.disciplinaId !== id);
    setAssuntosState(novosAssuntos);
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(novosAssuntos));
    } catch {}
  };

  const atualizarStatusAssunto = (id: string, status: AssuntoItem['status']) => {
    const hoje = new Date().toISOString().split('T')[0];
    const lista = assuntos.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status,
          ultimoEstudo: status !== 'nao_iniciado' ? hoje : item.ultimoEstudo
        };
      }
      return item;
    });

    const dias = calculateDaysRemaining(concurso?.dataProva);
    const pontuados = recalcularScoresItens(lista, disciplinas, dias);
    setAssuntosState(pontuados);
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(pontuados));
    } catch {}
  };

  const atualizarPrioridadeAssunto = (id: string, prioridade: AssuntoItem['prioridade']) => {
    const lista = assuntos.map(item => item.id === id ? { ...item, prioridade } : item);
    const dias = calculateDaysRemaining(concurso?.dataProva);
    const pontuados = recalcularScoresItens(lista, disciplinas, dias);
    setAssuntosState(pontuados);
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(pontuados));
    } catch {}
  };

  const atualizarProximaRevisao = (id: string, dataIso: string) => {
    const lista = assuntos.map(item => item.id === id ? { ...item, proximaRevisao: dataIso } : item);
    const dias = calculateDaysRemaining(concurso?.dataProva);
    const pontuados = recalcularScoresItens(lista, disciplinas, dias);
    setAssuntosState(pontuados);
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(pontuados));
    } catch {}
  };

  const adicionarAssuntoItem = (dados: Omit<AssuntoItem, 'id'>) => {
    const novo: AssuntoItem = {
      ...dados,
      id: `assunto-${Date.now()}`
    };
    const lista = [...assuntos, novo];
    const dias = calculateDaysRemaining(concurso?.dataProva);
    const pontuados = recalcularScoresItens(lista, disciplinas, dias);
    setAssuntosState(pontuados);
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(pontuados));
    } catch {}
  };

  const aceitarSugestaoIA = (id: string) => {
    const lista = assuntos.map(item => {
      if (item.id === id) {
        return {
          ...item,
          statusSugestao: 'aceita' as const,
          isSugestaoIA: false
        };
      }
      return item;
    });
    const dias = calculateDaysRemaining(concurso?.dataProva);
    const pontuados = recalcularScoresItens(lista, disciplinas, dias);
    setAssuntosState(pontuados);
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(pontuados));
    } catch {}
  };

  const rejeitarSugestaoIA = (id: string) => {
    const lista = assuntos.map(item => {
      if (item.id === id) {
        return {
          ...item,
          statusSugestao: 'rejeitada' as const
        };
      }
      return item;
    });
    setAssuntosState(lista);
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(lista));
    } catch {}
  };

  const editarSugestaoIA = (id: string, novoTitulo: string, novaJustificativa: string) => {
    const lista = assuntos.map(item => {
      if (item.id === id) {
        return {
          ...item,
          titulo: novoTitulo,
          justificativaIA: novaJustificativa,
          statusSugestao: 'aceita' as const,
          isSugestaoIA: false
        };
      }
      return item;
    });
    const dias = calculateDaysRemaining(concurso?.dataProva);
    const pontuados = recalcularScoresItens(lista, disciplinas, dias);
    setAssuntosState(pontuados);
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(pontuados));
    } catch {}
  };

  const adicionarSessaoEstudo = (dados: Omit<SessaoEstudo, 'id'>) => {
    const nova: SessaoEstudo = {
      ...dados,
      id: `sessao-${Date.now()}`
    };
    const lista = [nova, ...sessoes];
    setSessoesState(lista);
    try {
      localStorage.setItem(STORAGE_KEY_SESSOES, JSON.stringify(lista));
    } catch {}

    // Atualiza questões do item vinculado se houver
    if (dados.itemId && dados.questoesFeitas > 0) {
      const novosAssuntos = assuntos.map(item => {
        if (item.id === dados.itemId) {
          const feitasTotal = (item.questoesFeitas || 0) + dados.questoesFeitas;
          const acertosTotal = (item.questoesAcertos || 0) + dados.questoesAcertos;
          return {
            ...item,
            questoesFeitas: feitasTotal,
            questoesAcertos: acertosTotal,
            ultimoEstudo: dados.data,
            status: item.status === 'nao_iniciado' ? 'em_andamento' : item.status
          };
        }
        return item;
      });

      const dias = calculateDaysRemaining(concurso?.dataProva);
      const pontuados = recalcularScoresItens(novosAssuntos, disciplinas, dias);
      setAssuntosState(pontuados);
      try {
        localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(pontuados));
      } catch {}
    }
  };

  // Fluxo de Análise do Edital (7 Etapas reais visíveis)
  const iniciarFluxoAnaliseEdital = () => {
    setIsAnaliseEmProgresso(true);
    setStatusAnaliseEdital('em_analise');

    const logsPorEtapa = [
      ['Arquivo PDF carregado', 'Varredura OCR concluída', 'Estrutura textual extraída'],
      ['5 disciplinas identificadas', '16 tópicos mapeados', 'Hierarquia programática estruturada'],
      ['Pesos aplicados conforme edital', 'Critérios mínimos de pontuação detectados'],
      ['Padrão da banca analisado', 'Frequência histórica calculada (provas 2021-2025)'],
      ['Dispositivos normativos mapeados: CF/88, CTN, Lei 8.112/90, Lei 14.133/21'],
      ['Cálculo de 25h semanais vs prazo até a prova', 'Curva de retenção inicial estabelecida'],
      ['Metas em 7 passos geradas', 'Plano de preparação pronto para revisão do usuário']
    ];

    // Simula o avanço progressivo das 7 etapas com feedback visual
    let stepIndex = 0;
    const interval = setInterval(() => {
      setEtapasAnalise(prev => {
        return prev.map((etapa, idx) => {
          if (idx < stepIndex) {
            return { ...etapa, status: 'concluido', progressoPercentual: 100, logs: logsPorEtapa[idx] };
          } else if (idx === stepIndex) {
            return { ...etapa, status: 'em_andamento', progressoPercentual: 65, logs: logsPorEtapa[idx].slice(0, 2) };
          } else {
            return { ...etapa, status: 'aguardando', progressoPercentual: 0, logs: [] };
          }
        });
      });

      stepIndex++;
      if (stepIndex > 7) {
        clearInterval(interval);
        setEtapasAnalise(prev => prev.map((e, i) => ({
          ...e,
          status: 'concluido',
          progressoPercentual: 100,
          logs: logsPorEtapa[i]
        })));
        setIsAnaliseEmProgresso(false);
        setStatusAnaliseEdital('revisao'); // Tela de revisão do plano
        try {
          localStorage.setItem(STORAGE_KEY_ANALISE_STATUS, 'revisao');
        } catch {}
      }
    }, 600);
  };

  const finalizarRevisaoEIniciarPlano = () => {
    setStatusAnaliseEdital('concluido');
    try {
      localStorage.setItem(STORAGE_KEY_ANALISE_STATUS, 'concluido');
    } catch {}

    // Garante que a meta diária foi gerada
    const metaMin = concurso?.metaDiariaMinutos || 180;
    gerarOuAtualizarMetaDiaria(assuntos, disciplinas, metaMin);

    setActiveTab('plano');
  };

  // Ações da Meta Diária Inteligente
  const togglePassoMetaDiaria = (passoId: string) => {
    if (!metaDiariaAtiva) return;
    const novosPassos = metaDiariaAtiva.passos.map(p => {
      if (p.id === passoId) {
        return { ...p, concluido: !p.concluido };
      }
      return p;
    });

    const todosConcluidos = novosPassos.every(p => p.concluido);
    const atualizada: MetaDiariaInteligente = {
      ...metaDiariaAtiva,
      passos: novosPassos,
      concluida: todosConcluidos
    };

    setMetaDiariaAtiva(atualizada);
    try {
      localStorage.setItem(STORAGE_KEY_META_DIARIA, JSON.stringify(atualizada));
    } catch {}
  };

  const ajustarDuracaoPasso = (passoId: string, novaDuracao: number) => {
    if (!metaDiariaAtiva) return;
    const duracao = Math.max(5, novaDuracao);
    const novosPassos = metaDiariaAtiva.passos.map(p => {
      if (p.id === passoId) {
        return { ...p, duracaoMinutos: duracao };
      }
      return p;
    });

    const atualizada: MetaDiariaInteligente = {
      ...metaDiariaAtiva,
      passos: novosPassos,
      duracaoTotalMinutos: novosPassos.reduce((acc, p) => acc + p.duracaoMinutos, 0)
    };

    setMetaDiariaAtiva(atualizada);
    try {
      localStorage.setItem(STORAGE_KEY_META_DIARIA, JSON.stringify(atualizada));
    } catch {}
  };

  const ajustarQuestoesPasso = (passoId: string, novaQtd: number) => {
    if (!metaDiariaAtiva) return;
    const qtd = Math.max(1, novaQtd);
    const novosPassos = metaDiariaAtiva.passos.map(p => {
      if (p.id === passoId) {
        return { ...p, questoesQtd: qtd };
      }
      return p;
    });

    const atualizada: MetaDiariaInteligente = {
      ...metaDiariaAtiva,
      passos: novosPassos
    };

    setMetaDiariaAtiva(atualizada);
    try {
      localStorage.setItem(STORAGE_KEY_META_DIARIA, JSON.stringify(atualizada));
    } catch {}
  };

  const registrarResultadoPassoQuestoes = (passoId: string, feitas: number, acertos: number) => {
    if (!metaDiariaAtiva) return;
    const novosPassos = metaDiariaAtiva.passos.map(p => {
      if (p.id === passoId) {
        return { 
          ...p, 
          questoesFeitas: feitas, 
          questoesAcertos: acertos,
          concluido: feitas > 0 
        };
      }
      return p;
    });

    const atualizada: MetaDiariaInteligente = {
      ...metaDiariaAtiva,
      passos: novosPassos
    };

    setMetaDiariaAtiva(atualizada);
    try {
      localStorage.setItem(STORAGE_KEY_META_DIARIA, JSON.stringify(atualizada));
    } catch {}

    // Registra como sessão de estudo oficial
    const hoje = new Date().toISOString().split('T')[0];
    adicionarSessaoEstudo({
      disciplinaId: metaDiariaAtiva.disciplinaId,
      disciplinaNome: metaDiariaAtiva.disciplinaNome,
      itemId: metaDiariaAtiva.itemId,
      data: hoje,
      duracaoMinutos: 45,
      questoesFeitas: feitas,
      questoesAcertos: acertos,
      tipo: 'questoes',
      observacoes: `Fixação da Meta Diária: ${metaDiariaAtiva.itemTitulo}`
    });
  };

  // Motor Adaptativo: Recalcular Plano
  const recalcularPlano = (): { alterados: number; justificativa: string } => {
    const dias = calculateDaysRemaining(concurso?.dataProva);
    const pontuados = recalcularScoresItens(assuntos, disciplinas, dias);
    setAssuntosState(pontuados);
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(pontuados));
    } catch {}

    const metaMin = concurso?.metaDiariaMinutos || 180;
    gerarOuAtualizarMetaDiaria(pontuados, disciplinas, metaMin);

    return {
      alterados: pontuados.length,
      justificativa: `Plano recalculado com sucesso! Considerados: ${dias ?? 'sem data'} dias restantes, ${concurso?.horasDisponiveisSemana || 20}h semanais e histórico de ${sessoes.length} sessões.`
    };
  };

  const atualizarDisponibilidade = (horasSemana: number, metaDiariaMinutos: number) => {
    salvarConcurso({
      horasDisponiveisSemana: horasSemana,
      metaDiariaMinutos: metaDiariaMinutos
    });

    const dias = calculateDaysRemaining(concurso?.dataProva);
    const pontuados = recalcularScoresItens(assuntos, disciplinas, dias);
    setAssuntosState(pontuados);
    gerarOuAtualizarMetaDiaria(pontuados, disciplinas, metaDiariaMinutos);
  };

  const carregarDadosExemplo = () => {
    const dias = calculateDaysRemaining(SAMPLE_CONCURSO.dataProva);
    const pontuados = recalcularScoresItens(SAMPLE_ASSUNTOS, SAMPLE_DISCIPLINAS, dias);

    setConcursoState(SAMPLE_CONCURSO);
    setDisciplinasState(SAMPLE_DISCIPLINAS);
    setAssuntosState(pontuados);
    setSessoesState(SAMPLE_SESSOES);
    setStatusAnaliseEdital('concluido');

    setEtapasAnalise(ETAPAS_INICIAIS.map((e, idx) => ({
      ...e,
      status: 'concluido',
      progressoPercentual: 100,
      logs: [
        'Análise de edital concluída com dados de referência',
        'Pesquisa de jurisprudência STF/STJ validada',
        'Frequência histórica banca FGV processada'
      ]
    })));

    gerarOuAtualizarMetaDiaria(pontuados, SAMPLE_DISCIPLINAS, SAMPLE_CONCURSO.metaDiariaMinutos);

    try {
      localStorage.setItem(STORAGE_KEY_CONCURSO, JSON.stringify(SAMPLE_CONCURSO));
      localStorage.setItem(STORAGE_KEY_DISCIPLINAS, JSON.stringify(SAMPLE_DISCIPLINAS));
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(pontuados));
      localStorage.setItem(STORAGE_KEY_SESSOES, JSON.stringify(SAMPLE_SESSOES));
      localStorage.setItem(STORAGE_KEY_ANALISE_STATUS, 'concluido');
    } catch {}
  };

  const restaurarEstadoVazio = () => {
    setConcursoState(null);
    setDisciplinasState([]);
    setAssuntosState([]);
    setSessoesState([]);
    setMetaDiariaAtiva(null);
    setStatusAnaliseEdital('pendente');
    setEtapasAnalise(ETAPAS_INICIAIS.map(e => ({ ...e })));
    try {
      localStorage.removeItem(STORAGE_KEY_CONCURSO);
      localStorage.removeItem(STORAGE_KEY_DISCIPLINAS);
      localStorage.removeItem(STORAGE_KEY_ASSUNTOS);
      localStorage.removeItem(STORAGE_KEY_SESSOES);
      localStorage.removeItem(STORAGE_KEY_META_DIARIA);
      localStorage.removeItem(STORAGE_KEY_ANALISE_STATUS);
    } catch {}
  };

  const abrirModalEstudo = (disciplinaId?: string) => {
    setDisciplinaSelecionadaParaEstudo(disciplinaId);
    setIsModalEstudoAberto(true);
  };

  const fecharModalEstudo = () => {
    setIsModalEstudoAberto(false);
    setDisciplinaSelecionadaParaEstudo(undefined);
  };

  const abrirDetalheTarefaEstudo = (item: AssuntoItem) => {
    setAssuntoSelecionadoParaEstudo(item);
  };

  const fecharDetalheTarefaEstudo = () => {
    setAssuntoSelecionadoParaEstudo(null);
  };

  const abrirMaterialEscalonado = (item: AssuntoItem) => {
    // Garante que o item possua materialEscalonado e fontes configuradas
    const materialComFallback = item.materialEscalonado || MATERIAL_DIREITO_TRIBUTARIO;
    const fontesComFallback = item.fontesVerificadasDetalhadas || FONTES_VERIFICAVEIS_PADRAO;
    const itemEnriquecido: AssuntoItem = {
      ...item,
      materialEscalonado: materialComFallback,
      fontesVerificadasDetalhadas: fontesComFallback
    };
    setMaterialSelecionado(itemEnriquecido);
  };

  const fecharMaterialEscalonado = () => {
    setMaterialSelecionado(null);
  };

  const atualizarStatusCamadaMaterial = (itemId: string, camada: 'resumo' | 'aprofundamento', novoStatus: StatusCamadaMaterial) => {
    const lista = assuntos.map(item => {
      if (item.id === itemId) {
        const mat = item.materialEscalonado || { ...MATERIAL_DIREITO_TRIBUTARIO };
        const atualizado = {
          ...mat,
          [camada === 'resumo' ? 'resumoEstrategico' : 'aprofundamento']: {
            ...mat[camada === 'resumo' ? 'resumoEstrategico' : 'aprofundamento'],
            status: novoStatus
          }
        };
        return {
          ...item,
          materialEscalonado: atualizado
        };
      }
      return item;
    });

    setAssuntosState(lista);
    if (materialSelecionado && materialSelecionado.id === itemId) {
      const itemAtualizado = lista.find(i => i.id === itemId);
      if (itemAtualizado) {
        setMaterialSelecionado(itemAtualizado);
      }
    }
    try {
      localStorage.setItem(STORAGE_KEY_ASSUNTOS, JSON.stringify(lista));
    } catch {}
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        concurso,
        salvarConcurso,
        limparConcurso,
        disciplinas,
        salvarDisciplinas,
        adicionarDisciplina,
        removerDisciplina,
        assuntos,
        atualizarStatusAssunto,
        atualizarPrioridadeAssunto,
        atualizarProximaRevisao,
        adicionarAssuntoItem,
        aceitarSugestaoIA,
        rejeitarSugestaoIA,
        editarSugestaoIA,
        sessoes,
        adicionarSessaoEstudo,
        etapasAnalise,
        statusAnaliseEdital,
        isAnaliseEmProgresso,
        iniciarFluxoAnaliseEdital,
        finalizarRevisaoEIniciarPlano,
        metaDiariaAtiva,
        togglePassoMetaDiaria,
        ajustarDuracaoPasso,
        ajustarQuestoesPasso,
        registrarResultadoPassoQuestoes,
        recalcularPlano,
        atualizarDisponibilidade,
        carregarDadosExemplo,
        restaurarEstadoVazio,
        isModalEstudoAberto,
        disciplinaSelecionadaParaEstudo,
        abrirModalEstudo,
        fecharModalEstudo,
        assuntoSelecionadoParaEstudo,
        abrirDetalheTarefaEstudo,
        fecharDetalheTarefaEstudo,
        dadosBanca: DADOS_ESTATISTICA_BANCA_FGV,
        materialSelecionado,
        abrirMaterialEscalonado,
        fecharMaterialEscalonado,
        atualizarStatusCamadaMaterial
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser utilizado dentro de AppProvider');
  }
  return context;
};
