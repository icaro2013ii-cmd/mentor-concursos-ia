import { AssuntoItem, Concurso, Disciplina, SessaoEstudo } from '../types';
import { MATERIAL_DIREITO_TRIBUTARIO, FONTES_VERIFICAVEIS_PADRAO } from './sampleMaterialEscalonado';

export const SAMPLE_CONCURSO: Concurso = {
  id: 'concurso-rfb-2026',
  nome: 'Receita Federal do Brasil — 2026',
  orgao: 'Secretaria Especial da Receita Federal do Brasil',
  cargo: 'Auditor-Fiscal da Receita Federal do Brasil',
  banca: 'FGV Concursos',
  dataProva: '2026-11-29',
  editalArquivoNome: 'Edital_RFB_Auditor_2026.pdf',
  editalTamanhoBytes: 4280000,
  editalUploadData: '2026-10-20',
  horasDisponiveisSemana: 25,
  metaDiariaMinutos: 210, // 3h 30m
  observacoes: 'Foco prioritário em Direito Tributário e Legislação Aduaneira. Revisar jurisprudência do STJ e STF aos sábados.',
  criadoEm: '2026-10-20T10:00:00.000Z',
  atualizadoEm: '2026-10-24T08:00:00.000Z',
  statusAnalise: 'analisado',
  ultimaVerificacaoLegislativa: '2026-10-24 (Portal da Legislação / Planalto)',
  fonteLegislativaConsultada: 'Constituição Federal de 1988, CTN e Lei Federal nº 14.133/2021',
  alteracoesDetectadas: [
    'Nova Lei de Licitações (Lei 14.133/21): Consolidação dos prazos de dispensa e inexigibilidade.',
    'Emenda Constitucional nº 132/23 (Reforma Tributária): Período de transição do IBS e CBS verificado sem conflito com o conteúdo programático do edital.'
  ]
};

export const SAMPLE_DISCIPLINAS: Disciplina[] = [
  { id: 'disc-const', nome: 'Direito Constitucional', peso: 2, corTag: 'border-l-indigo-600', questoesEsperadas: 15, frequenciaHistoricaBanca: 18 },
  { id: 'disc-adm', nome: 'Direito Administrativo', peso: 2, corTag: 'border-l-sky-600', questoesEsperadas: 15, frequenciaHistoricaBanca: 18 },
  { id: 'disc-trib', nome: 'Direito Tributário', peso: 3, corTag: 'border-l-emerald-600', questoesEsperadas: 25, frequenciaHistoricaBanca: 28 },
  { id: 'disc-port', nome: 'Língua Portuguesa', peso: 2, corTag: 'border-l-amber-600', questoesEsperadas: 20, frequenciaHistoricaBanca: 20 },
  { id: 'disc-leg-trib', nome: 'Legislação Tributária e Aduaneira', peso: 3, corTag: 'border-l-purple-600', questoesEsperadas: 25, frequenciaHistoricaBanca: 25 }
];

export const SAMPLE_ASSUNTOS: AssuntoItem[] = [
  // DIREITO CONSTITUCIONAL
  {
    id: 'c-const-1',
    disciplinaId: 'disc-const',
    nivel: 'assunto',
    titulo: 'Dos Direitos e Deveres Individuais e Coletivos',
    descricao: 'Garantias fundamentais, remédios constitucionais e tratados de direitos humanos.',
    status: 'concluido',
    prioridade: 'alta',
    ultimoEstudo: '2026-10-21',
    proximaRevisao: '2026-10-28',
    questoesFeitas: 45,
    questoesAcertos: 40,
    referencias: ['CF/88, Art. 5º, incisos I a LXXIX', 'Súmulas Vinculantes do STF 11, 14, 25'],
    textoOriginalEdital: 'Item 1.1: Dos Direitos e Garantias Fundamentais: Direitos e Deveres Individuais e Coletivos.',
    frequenciaBancaObservada: 88,
    recenciaProvasAnalisadas: 'FGV (2022 - 2025)',
    importanciaCargo: 'alta',
    confiancaRecomendacao: 96,
    fontesConsultadas: ['Constituição da República Federativa do Brasil de 1988', 'Repositório de Jurisprudência do STF']
  },
  {
    id: 'c-const-1-sub1',
    disciplinaId: 'disc-const',
    parentId: 'c-const-1',
    nivel: 'subassunto',
    titulo: 'Remédios Constitucionais e Tutela Judicial',
    status: 'concluido',
    prioridade: 'alta',
    ultimoEstudo: '2026-10-21',
    questoesFeitas: 25,
    questoesAcertos: 23,
    referencias: ['Habeas Data (Lei 9.507/97)', 'Mandado de Segurança (Lei 12.016/09)'],
    frequenciaBancaObservada: 79,
    recenciaProvasAnalisadas: 'FGV (2023 - 2025)'
  },
  {
    id: 'c-const-1-art1',
    disciplinaId: 'disc-const',
    parentId: 'c-const-1-sub1',
    nivel: 'artigo_legal',
    titulo: 'Art. 5º, LXIX e LXX da CF/88 — Mandado de Segurança Individual e Coletivo',
    status: 'concluido',
    prioridade: 'alta',
    questoesFeitas: 15,
    questoesAcertos: 14,
    referencias: ['CF/88 Art. 5º LXIX e LXX', 'Súmula 625 e 632 do STF'],
    frequenciaBancaObservada: 84
  },
  {
    id: 'c-const-2',
    disciplinaId: 'disc-const',
    nivel: 'assunto',
    titulo: 'Da Organização do Estado e Repartição de Competências',
    descricao: 'Competências exclusivas, privativas, comuns e concorrentes dos entes federados.',
    status: 'em_andamento',
    prioridade: 'media',
    ultimoEstudo: '2026-10-23',
    proximaRevisao: '2026-10-25',
    questoesFeitas: 20,
    questoesAcertos: 14, // 70%
    referencias: ['CF/88, Art. 21 a 24 e Art. 30'],
    textoOriginalEdital: 'Item 2.0: Organização Político-Administrativa da República Federativa do Brasil.',
    frequenciaBancaObservada: 72,
    recenciaProvasAnalisadas: 'FGV e Cebraspe (2022 - 2024)',
    importanciaCargo: 'media',
    confiancaRecomendacao: 90
  },
  {
    id: 'c-const-2-art1',
    disciplinaId: 'disc-const',
    parentId: 'c-const-2',
    nivel: 'artigo_legal',
    titulo: 'Art. 22 e 24 da CF/88 — Competência Privativa vs Concorrente',
    status: 'em_andamento',
    prioridade: 'alta',
    questoesFeitas: 12,
    questoesAcertos: 7, // < 65% (recuperação de dificuldade)
    referencias: ['CF/88 Art. 22 (Civil, Comercial, Penal, Processual)', 'CF/88 Art. 24 (Tributário, Financeiro, Urbanístico)'],
    frequenciaBancaObservada: 82
  },

  // DIREITO ADMINISTRATIVO
  {
    id: 'c-adm-1',
    disciplinaId: 'disc-adm',
    nivel: 'assunto',
    titulo: 'Princípios da Administração Pública e Poderes Administrativos',
    status: 'concluido',
    prioridade: 'alta',
    ultimoEstudo: '2026-10-18',
    proximaRevisao: '2026-10-24', // Vencendo hoje
    questoesFeitas: 35,
    questoesAcertos: 31,
    referencias: ['CF/88 Art. 37, caput', 'Lei 9.784/99 Art. 2º'],
    textoOriginalEdital: 'Item 1.0: Regime Jurídico Administrativo e Princípios Constitucionais Expressos e Implícitos.',
    frequenciaBancaObservada: 86,
    recenciaProvasAnalisadas: 'FGV (2021 - 2025)',
    importanciaCargo: 'alta',
    confiancaRecomendacao: 95
  },
  {
    id: 'c-adm-1-art1',
    disciplinaId: 'disc-adm',
    parentId: 'c-adm-1',
    nivel: 'artigo_legal',
    titulo: 'Art. 37, caput e § 4º da CF/88 — LIMPE e Improbidade Administrativa',
    status: 'concluido',
    prioridade: 'alta',
    questoesFeitas: 20,
    questoesAcertos: 19,
    referencias: ['CF/88 Art. 37 § 4º', 'Lei 8.429/92 com redação da Lei 14.230/21'],
    frequenciaBancaObservada: 91
  },
  {
    id: 'c-adm-2',
    disciplinaId: 'disc-adm',
    nivel: 'assunto',
    titulo: 'Licitações e Contratos Administrativos — Nova Lei de Licitações',
    descricao: 'Modalidades, critérios de julgamento, contratação direta e dispensa de licitação.',
    status: 'em_revisao',
    prioridade: 'alta',
    ultimoEstudo: '2026-10-22',
    proximaRevisao: '2026-10-25',
    questoesFeitas: 30,
    questoesAcertos: 21,
    referencias: ['Lei Federal nº 14.133/2021'],
    textoOriginalEdital: 'Item 3.0: Licitações e Contratos da Administração Pública na Lei nº 14.133/2021.',
    frequenciaBancaObservada: 93,
    recenciaProvasAnalisadas: 'FGV (2023 - 2025)',
    importanciaCargo: 'alta',
    confiancaRecomendacao: 98
  },
  {
    id: 'c-adm-2-sub1',
    disciplinaId: 'disc-adm',
    parentId: 'c-adm-2',
    nivel: 'subassunto',
    titulo: 'Contratação Direta: Inexigibilidade vs Dispensa de Licitação',
    status: 'em_revisao',
    prioridade: 'alta',
    questoesFeitas: 18,
    questoesAcertos: 11,
    referencias: ['Lei 14.133/21, Art. 74 (Inexigibilidade) e Art. 75 (Dispensa)'],
    frequenciaBancaObservada: 89
  },
  {
    id: 'c-adm-3',
    disciplinaId: 'disc-adm',
    nivel: 'assunto',
    titulo: 'Regime Jurídico dos Servidores Públicos Civis da União',
    status: 'nao_iniciado',
    prioridade: 'alta',
    questoesFeitas: 0,
    questoesAcertos: 0,
    referencias: ['Lei Federal nº 8.112/1990'],
    textoOriginalEdital: 'Item 4.0: Regime Jurídico Único: Provimento, Vacância, Direitos, Vantagens e Regime Disciplinar.',
    frequenciaBancaObservada: 85,
    recenciaProvasAnalisadas: 'FGV (2020 - 2024)',
    importanciaCargo: 'alta',
    confiancaRecomendacao: 94
  },

  // DIREITO TRIBUTÁRIO (DESTAQUE DA META DIÁRIA)
  {
    id: 'c-trib-1',
    disciplinaId: 'disc-trib',
    nivel: 'assunto',
    titulo: 'Sistema Tributário Nacional e Limitações ao Poder de Tributar',
    status: 'concluido',
    prioridade: 'alta',
    ultimoEstudo: '2026-10-19',
    proximaRevisao: '2026-10-24', // vencendo hoje
    questoesFeitas: 40,
    questoesAcertos: 36,
    referencias: ['CF/88 Art. 145 a 152', 'CTN Art. 9º a 15'],
    textoOriginalEdital: 'Item 1.0: Sistema Tributário Nacional: Princípios Gerais e Limitações ao Poder de Tributar.',
    frequenciaBancaObservada: 94,
    recenciaProvasAnalisadas: 'FGV (2021 - 2025)',
    importanciaCargo: 'alta',
    confiancaRecomendacao: 99,
    fontesConsultadas: ['Constituição Federal de 1988 (Art. 145 a 152)', 'Código Tributário Nacional (Lei 5.172/1966)', 'Súmula Vinculante 50 STF'],
    materialEscalonado: MATERIAL_DIREITO_TRIBUTARIO,
    fontesVerificadasDetalhadas: FONTES_VERIFICAVEIS_PADRAO
  },
  {
    id: 'c-trib-1-sub1',
    disciplinaId: 'disc-trib',
    parentId: 'c-trib-1',
    nivel: 'subassunto',
    titulo: 'Princípios Constitucionais Tributários e Imunidades',
    status: 'concluido',
    prioridade: 'alta',
    questoesFeitas: 24,
    questoesAcertos: 22,
    referencias: ['CF/88 Art. 150 (Legalidade, Anterioridade, Irretroatividade, Isonomia, Não-confisco)'],
    frequenciaBancaObservada: 90,
    materialEscalonado: MATERIAL_DIREITO_TRIBUTARIO,
    fontesVerificadasDetalhadas: FONTES_VERIFICAVEIS_PADRAO
  },
  {
    id: 'c-trib-2',
    disciplinaId: 'disc-trib',
    nivel: 'assunto',
    titulo: 'Crédito Tributário — Conceito, Constituição e Modalidades de Lançamento',
    descricao: 'Hipóteses de lançamento de ofício, por declaração e por homologação. Suspensão, extinção e exclusão.',
    status: 'nao_iniciado',
    prioridade: 'alta',
    questoesFeitas: 0,
    questoesAcertos: 0,
    referencias: ['CTN Art. 139 a 150 (Lançamento)', 'CTN Art. 151 (Suspensão)', 'CTN Art. 156 (Extinção)'],
    textoOriginalEdital: 'Item 2.0: Do Crédito Tributário: Constituição, Lançamento de Ofício, por Declaração e por Homologação; Suspensão, Extinção e Exclusão.',
    frequenciaBancaObservada: 96,
    recenciaProvasAnalisadas: 'FGV (2022 - 2025)',
    importanciaCargo: 'alta',
    confiancaRecomendacao: 99,
    fontesConsultadas: ['Código Tributário Nacional (Lei 5.172/1966)', 'Súmulas do CARF e do STJ'],
    materialEscalonado: {
      ...MATERIAL_DIREITO_TRIBUTARIO,
      resumoEstrategico: {
        ...MATERIAL_DIREITO_TRIBUTARIO.resumoEstrategico,
        status: 'nao_iniciado',
        visaoGeral: 'O crédito tributário decorre da obrigação principal e tem a mesma natureza desta (Art. 139 do CTN). As circunstâncias que modificam o crédito ou sua exigibilidade não afetam a obrigação tributária.',
        pontosAtencao: [
          'O lançamento é ato administrativo privativo da autoridade fiscal e plenamente vinculado (Art. 142 CTN).',
          'Modalidades: Lançamento de Ofício / Direto (IPTU, IPVA), por Declaração / Misto (ITBI) e por Homologação / Auto-lançamento (ICMS, IPI, IRPJ).',
          'Hipóteses de Suspensão (Art. 151 CTN): MODOPA - Moratória, Depósito integral, Reclamações e recursos, Liminares, Parcelamento.'
        ]
      },
      aprofundamento: {
        ...MATERIAL_DIREITO_TRIBUTARIO.aprofundamento,
        status: 'nao_iniciado'
      }
    },
    fontesVerificadasDetalhadas: FONTES_VERIFICAVEIS_PADRAO
  },
  {
    id: 'c-trib-3',
    disciplinaId: 'disc-trib',
    nivel: 'assunto',
    titulo: 'Obrigação Tributária Principal e Acessória',
    status: 'nao_iniciado',
    prioridade: 'alta',
    questoesFeitas: 0,
    questoesAcertos: 0,
    referencias: ['CTN Art. 113 a 127'],
    frequenciaBancaObservada: 81
  },

  // LÍNGUA PORTUGUESA
  {
    id: 'c-port-1',
    disciplinaId: 'disc-port',
    nivel: 'assunto',
    titulo: 'Compreensão e Interpretação Textual no Estilo FGV',
    status: 'concluido',
    prioridade: 'alta',
    ultimoEstudo: '2026-10-20',
    proximaRevisao: '2026-10-27',
    questoesFeitas: 50,
    questoesAcertos: 38,
    referencias: ['Provas recentes da banca FGV (RFB, Senado, TCU)'],
    frequenciaBancaObservada: 95,
    recenciaProvasAnalisadas: 'FGV (2022 - 2025)'
  },
  {
    id: 'c-port-2',
    disciplinaId: 'disc-port',
    nivel: 'assunto',
    titulo: 'Sintaxe do Período Composto: Orações Subordinadas e Nexos Coesivos',
    status: 'nao_iniciado',
    prioridade: 'media',
    questoesFeitas: 0,
    questoesAcertos: 0,
    referencias: ['Gramática Normativa — Bechara e Cunha & Cintra'],
    frequenciaBancaObservada: 74
  },

  // SUGESTÕES DA IA
  {
    id: 'c-sugestao-1',
    disciplinaId: 'disc-trib',
    nivel: 'artigo_legal',
    titulo: 'Art. 151 do CTN — Hipóteses de Suspensão da Exigibilidade do Crédito',
    descricao: 'Cobrança sistemática nas provas de Auditor-Fiscal: MODOPA (Moratória, Depósito, Recursos, Concessão de liminar, Parcelamento).',
    status: 'nao_iniciado',
    prioridade: 'alta',
    questoesFeitas: 0,
    questoesAcertos: 0,
    referencias: ['CTN Art. 151', 'Súmula 112 do STJ'],
    isSugestaoIA: true,
    statusSugestao: 'pendente',
    justificativaIA: 'Identificado no Edital RFB e presente em 78% das provas fiscais elaboradas pela FGV nos últimos 5 anos.'
  },
  {
    id: 'c-sugestao-2',
    disciplinaId: 'disc-adm',
    nivel: 'assunto',
    titulo: 'Processo Administrativo Disciplinar (PAD) e Sindicância na Lei 8.112/90',
    descricao: 'Prazos de prescrição, comissão de inquérito e garantias de contraditório.',
    status: 'nao_iniciado',
    prioridade: 'alta',
    questoesFeitas: 0,
    questoesAcertos: 0,
    referencias: ['Lei 8.112/90 Art. 143 a 182', 'Súmula Vinculante 5 do STF'],
    isSugestaoIA: true,
    statusSugestao: 'pendente',
    justificativaIA: 'Tema indispensável para carreiras do Poder Executivo Federal com histórico de pegadinhas sobre formalidades essenciais.'
  }
];

export const SAMPLE_SESSOES: SessaoEstudo[] = [
  {
    id: 'sess-1',
    disciplinaId: 'disc-const',
    disciplinaNome: 'Direito Constitucional',
    data: '2026-10-24', // Hoje
    duracaoMinutos: 90,
    questoesFeitas: 25,
    questoesAcertos: 22,
    tipo: 'teoria',
    observacoes: 'Leitura do Art. 5º e resolução de questões de remédios constitucionais.'
  },
  {
    id: 'sess-2',
    disciplinaId: 'disc-adm',
    disciplinaNome: 'Direito Administrativo',
    data: '2026-10-24', // Hoje
    duracaoMinutos: 60,
    questoesFeitas: 18,
    questoesAcertos: 13,
    tipo: 'questoes',
    observacoes: 'Treino de contratação direta da Nova Lei de Licitações (Lei 14.133/21).'
  },
  {
    id: 'sess-3',
    disciplinaId: 'disc-trib',
    disciplinaNome: 'Direito Tributário',
    data: '2026-10-23',
    duracaoMinutos: 110,
    questoesFeitas: 30,
    questoesAcertos: 27,
    tipo: 'revisao',
    observacoes: 'Revisão das limitações constitucionais ao poder de tributar.'
  },
  {
    id: 'sess-4',
    disciplinaId: 'disc-port',
    disciplinaNome: 'Língua Portuguesa',
    data: '2026-10-22',
    duracaoMinutos: 75,
    questoesFeitas: 20,
    questoesAcertos: 16,
    tipo: 'questoes',
    observacoes: 'Interpretação e inferência no estilo da banca FGV.'
  }
];
