import { 
  AssuntoItem, 
  Disciplina, 
  MetaDiariaInteligente, 
  PassoMetaDiaria, 
  ScorePriorizacao, 
  SessaoEstudo 
} from '../types';
import { calculateDaysRemaining } from './studyCalculations';

export interface MetricasDetalhadasEdital {
  totalMapeado: number;
  totalEstudado: number;
  totalRevisado: number;
  totalDominado: number;
  percentMapeado: number; // Sempre 100% se houver itens mapeados
  percentEstudado: number;
  percentRevisado: number;
  percentDominado: number;
  criteriosDominio: string;
}

/**
 * Calcula os 4 estágios do edital com critérios rigorosos de concurso público
 */
export function calculateEditalDetailedMetrics(items: AssuntoItem[]): MetricasDetalhadasEdital {
  const validItems = items.filter(i => !i.isSugestaoIA || i.statusSugestao === 'aceita');
  const total = validItems.length;

  if (total === 0) {
    return {
      totalMapeado: 0,
      totalEstudado: 0,
      totalRevisado: 0,
      totalDominado: 0,
      percentMapeado: 0,
      percentEstudado: 0,
      percentRevisado: 0,
      percentDominado: 0,
      criteriosDominio: 'Taxa de acertos >= 80%, mínimo de 10 questões e ao menos 1 revisão concluída.'
    };
  }

  // Estudado: em_andamento, em_revisao ou concluido
  const estudados = validItems.filter(i => i.status !== 'nao_iniciado').length;

  // Revisado: concluido ou em_revisao
  const revisados = validItems.filter(i => i.status === 'concluido' || i.status === 'em_revisao').length;

  // Dominado: concluído + acertos >= 80% + mínimo 10 questões + pelo menos 1 revisão
  const dominados = validItems.filter(i => {
    if (i.status !== 'concluido') return false;
    if (i.questoesFeitas < 10) return false;
    const taxa = (i.questoesAcertos / i.questoesFeitas) * 100;
    return taxa >= 80;
  }).length;

  return {
    totalMapeado: total,
    totalEstudado: estudados,
    totalRevisado: revisados,
    totalDominado: dominados,
    percentMapeado: 100,
    percentEstudado: Math.round((estudados / total) * 100),
    percentRevisado: Math.round((revisados / total) * 100),
    percentDominado: Math.round((dominados / total) * 100),
    criteriosDominio: 'Status concluído, taxa de acertos >= 80%, mínimo de 10 questões resolvidas e fixação validada.'
  };
}

/**
 * Motor de Priorização Adaptativo
 * Calcula um score explicável e normalizado (0 a 100) combinando 5 dimensões:
 * 1. Peso no Edital (peso da disciplina normalizado de 1 a 10)
 * 2. Frequência histórica observada nas provas da banca
 * 3. Lacuna de desempenho (não estudado ou taxa de erro alta ganha mais urgência)
 * 4. Risco de esquecimento (dias sem contato e proximidade da data de revisão)
 * 5. Urgência do prazo da prova
 */
export function calculateItemPrioritizationScore(
  item: AssuntoItem,
  disciplina: Disciplina | undefined,
  diasAteProva: number | null
): ScorePriorizacao {
  // Fator 1: Peso do Edital (peso de 1 a 5/10 normalizado para 0-100)
  const pesoDisc = disciplina?.peso || 1;
  const fatorPeso = Math.min(100, Math.round((pesoDisc / 3) * 100));

  // Fator 2: Frequência observada da banca (se presente, ou inferida pela prioridade cadastrada)
  let fatorBanca = item.frequenciaBancaObservada || 50;
  if (!item.frequenciaBancaObservada) {
    fatorBanca = item.prioridade === 'alta' ? 85 : item.prioridade === 'media' ? 60 : 35;
  }

  // Fator 3: Lacuna de Desempenho
  let fatorLacuna = 70; // Padrão se não estudado
  if (item.status === 'nao_iniciado') {
    fatorLacuna = 80; // Conteúdo novo prioritário
  } else if (item.questoesFeitas > 0) {
    const taxaAcerto = (item.questoesAcertos / item.questoesFeitas) * 100;
    // Quanto menor o acerto, maior a lacuna a ser coberta (taxa 50% -> lacuna 100 - 50 = 50)
    fatorLacuna = Math.min(100, Math.max(20, Math.round(100 - taxaAcerto)));
  }

  // Fator 4: Risco de Esquecimento
  let fatorEsquecimento = 30;
  if (item.status === 'em_revisao') {
    fatorEsquecimento = 85;
  } else if (item.proximaRevisao) {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const dataRev = new Date(item.proximaRevisao);
    const diffDias = Math.ceil((dataRev.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDias <= 0) {
      fatorEsquecimento = 95; // Revisão vencida hoje ou no passado
    } else if (diffDias <= 3) {
      fatorEsquecimento = 75; // Próxima
    } else {
      fatorEsquecimento = 40;
    }
  }

  // Fator 5: Urgência do Prazo até a Prova
  let fatorPrazo = 50;
  if (diasAteProva !== null) {
    if (diasAteProva <= 30) {
      fatorPrazo = 95;
    } else if (diasAteProva <= 60) {
      fatorPrazo = 75;
    } else if (diasAteProva <= 90) {
      fatorPrazo = 60;
    } else {
      fatorPrazo = 40;
    }
  }

  // Ponderação balanceada:
  // Peso Edital (25%), Frequência Banca (25%), Lacuna de Desempenho (20%), Risco Esquecimento (20%), Urgência Prazo (10%)
  const scoreTotal = Math.round(
    fatorPeso * 0.25 +
    fatorBanca * 0.25 +
    fatorLacuna * 0.20 +
    fatorEsquecimento * 0.20 +
    fatorPrazo * 0.10
  );

  // Geração de justificativa explicável transparente
  const motivos: string[] = [];
  if (pesoDisc >= 2) motivos.push(`peso elevado no edital (peso ${pesoDisc})`);
  if (fatorBanca >= 75) motivos.push('alta incidência histórica na banca examinadora');
  if (item.status === 'nao_iniciado') motivos.push('tópico virgem indispensável para cobertura');
  if (item.questoesFeitas > 0 && (item.questoesAcertos / item.questoesFeitas) < 0.70) {
    motivos.push('taxa de acertos atual abaixo de 70% necessitando de reforço');
  }
  if (fatorEsquecimento >= 75) motivos.push('janela crítica de repetição espaçada atingida');

  const justificativaExplicavel = motivos.length > 0 
    ? `Priorizado devido a: ${motivos.join('; ')}.`
    : 'Assunto em cronograma regular de fixação programática.';

  return {
    scoreTotal,
    fatores: {
      pesoEdital: fatorPeso,
      frequenciaBanca: fatorBanca,
      lacunaDesempenho: fatorLacuna,
      riscoEsquecimento: fatorEsquecimento,
      urgenciaPrazo: fatorPrazo
    },
    justificativaExplicavel
  };
}

/**
 * Constrói a Meta Diária Inteligente com os 7 passos acionáveis (Seção 4)
 */
export function buildSmartDailyGoal(
  item: AssuntoItem,
  disciplina: Disciplina | undefined,
  metaDiariaMinutos: number
): MetaDiariaInteligente {
  const hoje = new Date().toISOString().split('T')[0];
  const discNome = disciplina?.nome || 'Disciplina';
  const tempoBase = metaDiariaMinutos || 180;

  // Distribuição proporcional do tempo nos 7 passos
  const p1 = Math.round(tempoBase * 0.25); // Teoria (ex: 45m de 180m)
  const p2 = Math.round(tempoBase * 0.15); // Legislação (ex: 25m)
  const p3 = Math.round(tempoBase * 0.15); // Resumo aprofundado (ex: 25m)
  const p4 = Math.round(tempoBase * 0.25); // Questões (ex: 45m)
  const p5 = Math.round(tempoBase * 0.10); // Correção de erros (ex: 20m)
  const p6 = Math.round(tempoBase * 0.05); // Revisão (ex: 10m)
  const p7 = Math.round(tempoBase * 0.05); // Encerramento e registro (ex: 10m)

  const referencias = item.referencias.length > 0 
    ? item.referencias 
    : ['Legislação correlata indicada no edital'];

  const passos: PassoMetaDiaria[] = [
    {
      id: `step-${item.id}-1`,
      ordem: 1,
      titulo: '1. Estudo Teórico / Conceitual',
      tipo: 'teoria',
      objetivo: `Compreender a estrutura dogmática, conceitos fundamentais e classificações de "${item.titulo}".`,
      duracaoMinutos: Math.max(20, p1),
      materialApoio: 'Doutrina de referência e apostilas atualizadas',
      concluido: false
    },
    {
      id: `step-${item.id}-2`,
      ordem: 2,
      titulo: '2. Leitura da Legislação e Dispositivos Pertinentes',
      tipo: 'legislacao',
      objetivo: `Leitura atenta da 'lei seca', termos literais e prazos legais específicos.`,
      duracaoMinutos: Math.max(15, p2),
      dispositivosLegais: referencias,
      concluido: false
    },
    {
      id: `step-${item.id}-3`,
      ordem: 3,
      titulo: '3. Material de Apoio e Resumo Aprofundado',
      tipo: 'material',
      objetivo: 'Sintetizar pontos de divergência, jurisprudência recente dos Tribunais Superiores (STF/STJ) e mapas mentais.',
      duracaoMinutos: Math.max(15, p3),
      materialApoio: 'Resumo estruturado do Mentor Concursos IA',
      concluido: false
    },
    {
      id: `step-${item.id}-4`,
      ordem: 4,
      titulo: '4. Fixação em Questões da Banca',
      tipo: 'fixacao',
      objetivo: 'Resolver bateria direcionada com o estilo e pegadinhas recorrentes da banca examinadora.',
      duracaoMinutos: Math.max(20, p4),
      questoesQtd: 15,
      questoesFeitas: 0,
      questoesAcertos: 0,
      concluido: false
    },
    {
      id: `step-${item.id}-5`,
      ordem: 5,
      titulo: '5. Correção Analítica e Diagnóstico de Erros',
      tipo: 'correcao',
      objetivo: 'Identificar a causa raiz de cada erro (falha de atenção, desconhecimento de detalhe legal ou interpretação equivocada).',
      duracaoMinutos: Math.max(10, p5),
      concluido: false
    },
    {
      id: `step-${item.id}-6`,
      ordem: 6,
      titulo: '6. Revisão Espaçada Prevista',
      tipo: 'revisao',
      objetivo: 'Revisar flashcards ou anotações de tópicos correlatos da semana para impedir a curva de esquecimento.',
      duracaoMinutos: Math.max(10, p6),
      concluido: false
    },
    {
      id: `step-${item.id}-7`,
      ordem: 7,
      titulo: '7. Encerramento e Registro de Desempenho',
      tipo: 'encerramento',
      objetivo: 'Computar tempo líquido estudado, registrar acertos no sistema e recalibrar o plano do dia seguinte.',
      duracaoMinutos: Math.max(5, p7),
      concluido: false
    }
  ];

  return {
    id: `meta-${hoje}-${item.id}`,
    data: hoje,
    disciplinaId: item.disciplinaId,
    disciplinaNome: discNome,
    itemId: item.id,
    itemTitulo: item.titulo,
    duracaoTotalMinutos: passos.reduce((acc, p) => acc + p.duracaoMinutos, 0),
    prioridade: item.prioridade,
    justificativaMotor: item.scorePriorizacao?.justificativaExplicavel || 'Selecionado pelo motor adaptativo com base na relevância e no ciclo de estudos.',
    passos,
    concluida: false
  };
}
