export type TabId = 
  | 'dashboard' 
  | 'concurso' 
  | 'conteudo' 
  | 'plano'
  | 'central' 
  | 'banca'
  | 'mentor' 
  | 'desempenho';

export interface Concurso {
  id: string;
  nome: string;
  orgao: string;
  cargo: string;
  banca: string;
  dataProva: string; // formato YYYY-MM-DD
  editalArquivoNome?: string;
  editalTamanhoBytes?: number;
  editalUploadData?: string;
  horasDisponiveisSemana: number;
  metaDiariaMinutos: number;
  observacoes: string;
  criadoEm: string;
  atualizadoEm: string;
  statusAnalise?: 'pendente' | 'em_analise' | 'analisado';
  ultimaVerificacaoLegislativa?: string;
  fonteLegislativaConsultada?: string;
  alteracoesDetectadas?: string[];
}

export interface Disciplina {
  id: string;
  nome: string;
  peso: number;
  corTag?: string;
  questoesEsperadas?: number;
  frequenciaHistoricaBanca?: number; // Ex: 18% da prova total
}

export type NivelItem = 'assunto' | 'subassunto' | 'artigo_legal';

export type StatusEstudo = 
  | 'nao_iniciado' 
  | 'em_andamento' 
  | 'concluido' 
  | 'em_revisao';

export type PrioridadeEstudo = 'alta' | 'media' | 'baixa';

export interface ScorePriorizacao {
  scoreTotal: number; // 0 a 100
  fatores: {
    pesoEdital: number; // 0-100
    frequenciaBanca: number; // 0-100
    lacunaDesempenho: number; // 0-100 (quanto menor o acerto, maior a lacuna)
    riscoEsquecimento: number; // 0-100 (dias desde o último estudo)
    urgenciaPrazo: number; // 0-100
  };
  justificativaExplicavel: string;
  evidenciasFundamentacao?: {
    itemEditalRef: string;
    bancaIncidencia: string;
    desempenhoAlunoTexto: string;
    curvaEsquecimentoTexto: string;
    prazoTexto: string;
  };
}

export type StatusCamadaMaterial = 'nao_iniciado' | 'em_leitura' | 'concluido';

export interface DispositivoLegalVerificavel {
  dispositivo: string;
  redacaoVigente: string;
  dataReferencia: string;
  statusVigencia: 'vigente' | 'alterada_recentemente' | 'redacao_historica';
  notaIncerteza?: string;
  fonteOficialNome: string;
  fonteOficialUrl?: string;
  dataConsulta: string;
}

export interface JurisprudenciaItem {
  tribunal: 'STF' | 'STJ' | 'CARF' | 'TST';
  tipo: 'Súmula Vinculante' | 'Súmula' | 'Tema Repetitivo' | 'Informativo';
  numero: string;
  enunciado: string;
  impactoNaBanca: string;
}

export interface PegadinhaBancaItem {
  pegadinha: string;
  comoBancaCobra: string;
  comoAcertar: string;
}

export interface ExemploPraticoItem {
  titulo: string;
  caso: string;
  resolucao: string;
}

export interface QuadroComparativoItem {
  aspecto: string;
  cenarioA: string;
  cenarioB: string;
}

export interface MaterialEscalonado {
  resumoEstrategico: {
    status: StatusCamadaMaterial;
    visaoGeral: string;
    conceitosFundamentais: string[];
    regrasEssenciais: string[];
    pontosAtencao: string[];
    topicosMaisCobrados: string[];
    tempoEstimadoMinutos: number;
    ultimaAtualizacao?: string;
  };
  aprofundamento: {
    status: StatusCamadaMaterial;
    explicacaoCompleta: string;
    exemplosPraticos: ExemploPraticoItem[];
    excecoesEDivergencias: string[];
    quadroComparativo: QuadroComparativoItem[];
    legislacaoAplicavelDetalhada: DispositivoLegalVerificavel[];
    jurisprudenciaPertinente: JurisprudenciaItem[];
    pegadinhasDaBanca: PegadinhaBancaItem[];
    tempoEstimadoMinutos: number;
    ultimaAtualizacao?: string;
  };
  sugestaoAprofundamentoIA: {
    sugerido: boolean;
    motivo: string;
    criterioComplexidade: 'alta' | 'media' | 'baixa';
  };
}

export interface FonteVerificavel {
  id: string;
  titulo: string;
  instituicao: string;
  dataPublicacao: string;
  enderecoFonte: string;
  dataConsulta: string;
  dispositivoEspecifico: string;
  statusVigencia: 'vigente' | 'historica' | 'sob_analise';
  grauCerteza: 'confirmado' | 'pendente_confirmacao';
  notaRigor?: string;
}

export interface AssuntoItem {
  id: string;
  disciplinaId: string;
  parentId?: string;
  nivel: NivelItem;
  titulo: string;
  descricao?: string;
  status: StatusEstudo;
  prioridade: PrioridadeEstudo;
  ultimoEstudo?: string; // ISO string (YYYY-MM-DD)
  proximaRevisao?: string; // ISO string (YYYY-MM-DD)
  questoesFeitas: number;
  questoesAcertos: number;
  referencias: string[];
  
  // Metadados do edital e pesquisa
  textoOriginalEdital?: string;
  pesoProva?: number;
  questoesEsperadas?: number;
  frequenciaBancaObservada?: number; // % observado em provas
  recenciaProvasAnalisadas?: string;
  importanciaCargo?: 'alta' | 'media' | 'baixa';
  dependencias?: string[];
  confiancaRecomendacao?: number;
  fontesConsultadas?: string[];
  fontesVerificadasDetalhadas?: FonteVerificavel[];
  
  // Material de estudo em duas camadas (Complemento A)
  materialEscalonado?: MaterialEscalonado;

  // Sugestões IA
  isSugestaoIA?: boolean;
  statusSugestao?: 'pendente' | 'aceita' | 'rejeitada';
  justificativaIA?: string;

  // Pontuação adaptativa e evidências
  scorePriorizacao?: ScorePriorizacao;
}

export type TipoAtividade = 'novo' | 'revisao' | 'recuperacao';

export interface AtividadeRecomendada {
  id: string;
  tipo: TipoAtividade;
  itemId: string;
  disciplinaId: string;
  disciplinaNome: string;
  titulo: string;
  duracaoEstimadaMinutos: number;
  prioridade: PrioridadeEstudo;
  justificativa: string;
  concluidaHoje: boolean;
}

export interface PassoMetaDiaria {
  id: string;
  ordem: number;
  titulo: string;
  tipo: 'teoria' | 'legislacao' | 'material' | 'fixacao' | 'correcao' | 'revisao' | 'encerramento';
  objetivo: string;
  duracaoMinutos: number;
  materialApoio?: string;
  dispositivosLegais?: string[];
  questoesQtd?: number;
  questoesFeitas?: number;
  questoesAcertos?: number;
  concluido: boolean;
}

export interface MetaDiariaInteligente {
  id: string;
  data: string; // YYYY-MM-DD
  disciplinaId: string;
  disciplinaNome: string;
  itemId: string;
  itemTitulo: string;
  duracaoTotalMinutos: number;
  prioridade: PrioridadeEstudo;
  justificativaMotor: string;
  passos: PassoMetaDiaria[];
  concluida: boolean;
}

export interface SessaoEstudo {
  id: string;
  itemId?: string;
  disciplinaId: string;
  disciplinaNome: string;
  data: string; // YYYY-MM-DD
  duracaoMinutos: number;
  questoesFeitas: number;
  questoesAcertos: number;
  tipo: 'teoria' | 'questoes' | 'revisao';
  observacoes?: string;
}

export interface MensagemMentor {
  id: string;
  remetente: 'usuario' | 'mentor' | 'sistema';
  conteudo: string;
  dataEnvio: string;
  referenciasCitadas?: string[];
}

export type StatusEtapaAnalise = 'aguardando' | 'em_andamento' | 'concluido' | 'erro';

export interface EtapaAnaliseEdital {
  id: number;
  numero: number;
  titulo: string;
  descricao: string;
  status: StatusEtapaAnalise;
  progressoPercentual: number;
  logs: string[];
}

// Módulo Estatístico: Análise da Banca (Complemento C)
export interface ItemEstatisticaAssunto {
  itemId: string;
  itemTitulo: string;
  disciplinaId: string;
  disciplinaNome: string;
  questoesAbsolutas: number;
  frequenciaPercentualDisciplina: number; // % dentro da disciplina
  frequenciaPercentualProvaTotal: number; // % na prova global
  evolucaoPorAno: { ano: number; questoes: number; taxa: number }[];
  taxaAcertoAluno: number | null; // Desempenho individual real do aluno
  grauConfianca: number; // 0 a 100
  origemDado: 'catalogado_em_prova' | 'estimativa_amostral';
}

export interface AnaliseEstatisticaBanca {
  bancaNome: string;
  orgaoReferencia: string;
  cargoReferencia: string;
  provasAnalisadasQtd: number;
  periodoAbrangido: string;
  totalQuestoesClassificadas: number;
  dataUltimaAtualizacaoAmostra: string;
  limitacoesAmostra: string;
  grauConfiancaGeral: number;
  provasCatalogo: {
    id: string;
    nomeConcurso: string;
    ano: number;
    cargo: string;
    questoesAnalisadas: number;
    gabaritoOficialConfirmado: boolean;
    fonteUrl: string;
  }[];
  evolucaoAnual: { ano: number; questoes: number; focoDoutrinario: string }[];
  itensEstatisticos: ItemEstatisticaAssunto[];
}
