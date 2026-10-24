import { 
  AssuntoItem, 
  AtividadeRecomendada, 
  Concurso, 
  Disciplina, 
  SessaoEstudo 
} from '../types';

/**
 * Retorna a quantidade de dias restantes até a prova.
 * Retorna null se não houver data válida ou se a data for inválida.
 */
export function calculateDaysRemaining(dataProvaStr: string | undefined): number | null {
  if (!dataProvaStr || !dataProvaStr.trim()) return null;

  const parts = dataProvaStr.split('-');
  if (parts.length !== 3) return null;

  const ano = parseInt(parts[0], 10);
  const mes = parseInt(parts[1], 10) - 1;
  const dia = parseInt(parts[2], 10);

  if (isNaN(ano) || isNaN(mes) || isNaN(dia)) return null;

  const dataProva = new Date(ano, mes, dia);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const diffMs = dataProva.getTime() - hoje.getTime();
  const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  return diffDias;
}

/**
 * Calcula o progresso do edital em porcentagem e quantidade de tópicos
 */
export function calculateEditalProgress(items: AssuntoItem[]): {
  total: number;
  concluidos: number;
  emAndamento: number;
  emRevisao: number;
  naoIniciados: number;
  percentual: number;
} {
  // Apenas itens aceitos (ou itens não-sugestões pendentes) entram na contagem oficial
  const validItems = items.filter(i => !i.isSugestaoIA || i.statusSugestao === 'aceita');
  const total = validItems.length;

  if (total === 0) {
    return {
      total: 0,
      concluidos: 0,
      emAndamento: 0,
      emRevisao: 0,
      naoIniciados: 0,
      percentual: 0
    };
  }

  const concluidos = validItems.filter(i => i.status === 'concluido').length;
  const emAndamento = validItems.filter(i => i.status === 'em_andamento').length;
  const emRevisao = validItems.filter(i => i.status === 'em_revisao').length;
  const naoIniciados = validItems.filter(i => i.status === 'nao_iniciado').length;

  // Itens concluídos valem 100%, em revisão valem 80%, em andamento valem 30%
  const pontuacao = (concluidos * 1.0) + (emRevisao * 0.8) + (emAndamento * 0.3);
  const percentual = Math.min(100, Math.round((pontuacao / total) * 100));

  return {
    total,
    concluidos,
    emAndamento,
    emRevisao,
    naoIniciados,
    percentual
  };
}

/**
 * Calcula o tempo total estudado no dia selecionado (padrão: hoje) em minutos
 */
export function calculateDailyStudyMinutes(sessoes: SessaoEstudo[], targetDateStr?: string): number {
  const targetDate = targetDateStr || new Date().toISOString().split('T')[0];
  
  return sessoes
    .filter(s => s.data === targetDate)
    .reduce((acc, curr) => acc + curr.duracaoMinutos, 0);
}

/**
 * Retorna o número de revisões pendentes com base na data da próxima revisão
 */
export function calculatePendingReviewsCount(items: AssuntoItem[], referenceDate?: Date): number {
  const hoje = referenceDate || new Date();
  hoje.setHours(23, 59, 59, 999);

  return items.filter(item => {
    if (item.isSugestaoIA && item.statusSugestao !== 'aceita') return false;
    if (item.status !== 'em_revisao' && item.status !== 'concluido') return false;
    if (!item.proximaRevisao) return false;

    const dataRev = new Date(item.proximaRevisao);
    return dataRev.getTime() <= hoje.getTime();
  }).length;
}

export interface DisciplinePerformance {
  disciplinaId: string;
  disciplinaNome: string;
  peso: number;
  totalQuestoes: number;
  totalAcertos: number;
  taxaAcerto: number | null; // null se 0 questões
  totalItens: number;
  itensConcluidos: number;
  tempoEstudadoMinutos: number;
}

/**
 * Calcula o desempenho real por disciplina sem inventar dados
 */
export function calculateDisciplinePerformance(
  disciplinas: Disciplina[],
  items: AssuntoItem[],
  sessoes: SessaoEstudo[]
): DisciplinePerformance[] {
  return disciplinas.map(disc => {
    const discItems = items.filter(i => i.disciplinaId === disc.id && (!i.isSugestaoIA || i.statusSugestao === 'aceita'));
    const discSessoes = sessoes.filter(s => s.disciplinaId === disc.id);

    const questoesDosItens = discItems.reduce((acc, i) => acc + (i.questoesFeitas || 0), 0);
    const acertosDosItens = discItems.reduce((acc, i) => acc + (i.questoesAcertos || 0), 0);

    const questoesDasSessoes = discSessoes.reduce((acc, s) => acc + (s.questoesFeitas || 0), 0);
    const acertosDasSessoes = discSessoes.reduce((acc, s) => acc + (s.questoesAcertos || 0), 0);

    const totalQuestoes = questoesDosItens + questoesDasSessoes;
    const totalAcertos = acertosDosItens + acertosDasSessoes;

    const taxaAcerto = totalQuestoes > 0 
      ? Math.round((totalAcertos / totalQuestoes) * 100) 
      : null;

    const tempoEstudadoMinutos = discSessoes.reduce((acc, s) => acc + s.duracaoMinutos, 0);
    const itensConcluidos = discItems.filter(i => i.status === 'concluido').length;

    return {
      disciplinaId: disc.id,
      disciplinaNome: disc.nome,
      peso: disc.peso,
      totalQuestoes,
      totalAcertos,
      taxaAcerto,
      totalItens: discItems.length,
      itensConcluidos,
      tempoEstudadoMinutos
    };
  });
}

/**
 * Gera atividades de estudo para as três áreas da Central de Estudos:
 * 1. Conteúdo novo
 * 2. Revisões programadas
 * 3. Recuperação de dificuldades
 */
export function generateStudyActivities(
  disciplinas: Disciplina[],
  items: AssuntoItem[]
): {
  novo: AtividadeRecomendada[];
  revisoes: AtividadeRecomendada[];
  recuperacao: AtividadeRecomendada[];
} {
  const activeItems = items.filter(i => !i.isSugestaoIA || i.statusSugestao === 'aceita');
  const discMap = new Map(disciplinas.map(d => [d.id, d.nome]));

  // 1. Conteúdo Novo: itens não iniciados, ordenados por prioridade (alta > média > baixa)
  const itensNovos = activeItems.filter(i => i.status === 'nao_iniciado');
  const sortedNovos = [...itensNovos].sort((a, b) => {
    const pOrder = { alta: 3, media: 2, baixa: 1 };
    return pOrder[b.prioridade] - pOrder[a.prioridade];
  });

  const novo: AtividadeRecomendada[] = sortedNovos.slice(0, 4).map(item => ({
    id: `rec-novo-${item.id}`,
    tipo: 'novo',
    itemId: item.id,
    disciplinaId: item.disciplinaId,
    disciplinaNome: discMap.get(item.disciplinaId) || 'Disciplina',
    titulo: item.titulo,
    duracaoEstimadaMinutos: 45,
    prioridade: item.prioridade,
    justificativa: item.prioridade === 'alta' 
      ? 'Tópico de alta relevância no edital ainda não iniciado.' 
      : 'Sequência programática recomendada para avanço do conteúdo.',
    concluidaHoje: false
  }));

  // 2. Revisões Programadas: itens em revisão ou concluídos com data de revisão próxima ou vencida
  const itensRevisao = activeItems.filter(i => (i.status === 'em_revisao' || i.status === 'concluido') && i.proximaRevisao);
  const revisoes: AtividadeRecomendada[] = itensRevisao.slice(0, 4).map(item => ({
    id: `rec-rev-${item.id}`,
    tipo: 'revisao',
    itemId: item.id,
    disciplinaId: item.disciplinaId,
    disciplinaNome: discMap.get(item.disciplinaId) || 'Disciplina',
    titulo: item.titulo,
    duracaoEstimadaMinutos: 30,
    prioridade: item.prioridade,
    justificativa: 'Ciclo de repetição espaçada para fixação de dispositivos e súmulas.',
    concluidaHoje: false
  }));

  // 3. Recuperação de Dificuldades: itens com questões resolvidas e taxa de acerto < 70%
  const itensDificuldade = activeItems.filter(i => {
    if (i.questoesFeitas < 5) return false;
    const taxa = (i.questoesAcertos / i.questoesFeitas) * 100;
    return taxa < 70;
  });

  const recuperacao: AtividadeRecomendada[] = itensDificuldade.slice(0, 4).map(item => {
    const taxa = Math.round((item.questoesAcertos / item.questoesFeitas) * 100);
    return {
      id: `rec-dific-${item.id}`,
      tipo: 'recuperacao',
      itemId: item.id,
      disciplinaId: item.disciplinaId,
      disciplinaNome: discMap.get(item.disciplinaId) || 'Disciplina',
      titulo: item.titulo,
      duracaoEstimadaMinutos: 40,
      prioridade: 'alta',
      justificativa: `Desempenho atual de ${taxa}% em ${item.questoesFeitas} questões. Reforço de jurisprudência e resolução guiada.`,
      concluidaHoje: false
    };
  });

  return { novo, revisoes, recuperacao };
}

/**
 * Formata minutos em formato amigável (ex: "2h 30m" ou "45 min")
 */
export function formatMinutes(minutos: number): string {
  if (minutos <= 0) return '0 min';
  const horas = Math.floor(minutos / 60);
  const mins = minutos % 60;
  if (horas === 0) return `${mins} min`;
  if (mins === 0) return `${horas}h`;
  return `${horas}h ${mins}m`;
}
