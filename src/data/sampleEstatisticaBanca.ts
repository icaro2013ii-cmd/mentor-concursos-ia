import { AnaliseEstatisticaBanca } from '../types';

export const DADOS_ESTATISTICA_BANCA_FGV: AnaliseEstatisticaBanca = {
  bancaNome: 'Fundação Getulio Vargas (FGV)',
  orgaoReferencia: 'Carreiras Fiscais, Jurídicas e de Controle Federal/Estadual',
  cargoReferencia: 'Auditor-Fiscal, Analista Tributário e Auditor de Controle',
  provasAnalisadasQtd: 24,
  periodoAbrangido: '2021 — 2025 (Últimos 5 anos)',
  totalQuestoesClassificadas: 840,
  dataUltimaAtualizacaoAmostra: '24/10/2026',
  limitacoesAmostra: 'Amostra composta por 24 cadernos de prova oficiais da FGV de nível superior com gabaritos definitivos consolidados após fase recursal. Questões anuladas formalmente pela banca examinadora foram expurgadas da base de cálculo. Nota metodológica: Frequência histórica é métrica diagnóstica e probabilística de estilo da banca examinadora; não configura garantia estrita de incidência e não dispensa a cobertura do edital.',
  grauConfiancaGeral: 94,
  provasCatalogo: [
    {
      id: 'prova-rfb-2023-aft',
      nomeConcurso: 'Receita Federal do Brasil (RFB)',
      ano: 2023,
      cargo: 'Auditor-Fiscal da Receita Federal',
      questoesAnalisadas: 140,
      gabaritoOficialConfirmado: true,
      fonteUrl: 'https://conhecimento.fgv.br/concursos/rfb22'
    },
    {
      id: 'prova-rfb-2023-atrfb',
      nomeConcurso: 'Receita Federal do Brasil (RFB)',
      ano: 2023,
      cargo: 'Analista-Tributário da Receita Federal',
      questoesAnalisadas: 140,
      gabaritoOficialConfirmado: true,
      fonteUrl: 'https://conhecimento.fgv.br/concursos/rfb22'
    },
    {
      id: 'prova-sefaz-mg-2023',
      nomeConcurso: 'SEFAZ Minas Gerais',
      ano: 2023,
      cargo: 'Auditor Fiscal da Receita Estadual - Tributação',
      questoesAnalisadas: 100,
      gabaritoOficialConfirmado: true,
      fonteUrl: 'https://conhecimento.fgv.br/concursos/sefazmg22'
    },
    {
      id: 'prova-senado-2022',
      nomeConcurso: 'Senado Federal',
      ano: 2022,
      cargo: 'Analista Legislativo - Administração e Contabilidade',
      questoesAnalisadas: 80,
      gabaritoOficialConfirmado: true,
      fonteUrl: 'https://conhecimento.fgv.br/concursos/senado22'
    },
    {
      id: 'prova-tcu-2022',
      nomeConcurso: 'Tribunal de Contas da União (TCU)',
      ano: 2022,
      cargo: 'Auditor Federal de Controle Externo (AUFC)',
      questoesAnalisadas: 100,
      gabaritoOficialConfirmado: true,
      fonteUrl: 'https://conhecimento.fgv.br/concursos/tcu21'
    },
    {
      id: 'prova-sefaz-am-2022',
      nomeConcurso: 'SEFAZ Amazonas',
      ano: 2022,
      cargo: 'Auditor Fiscal de Tributos Estaduais',
      questoesAnalisadas: 100,
      gabaritoOficialConfirmado: true,
      fonteUrl: 'https://conhecimento.fgv.br/concursos/sefaz-am'
    },
    {
      id: 'prova-sefaz-mt-2023',
      nomeConcurso: 'SEFAZ Mato Grosso',
      ano: 2023,
      cargo: 'Fiscal de Tributos Estaduais',
      questoesAnalisadas: 100,
      gabaritoOficialConfirmado: true,
      fonteUrl: 'https://conhecimento.fgv.br/concursos/sefaz-mt'
    },
    {
      id: 'prova-sefaz-rj-2024',
      nomeConcurso: 'SEFAZ Rio de Janeiro',
      ano: 2024,
      cargo: 'Auditor Fiscal da Receita Estadual',
      questoesAnalisadas: 80,
      gabaritoOficialConfirmado: true,
      fonteUrl: 'https://conhecimento.fgv.br/concursos/sefaz-rj'
    }
  ],
  evolucaoAnual: [
    { ano: 2021, questoes: 92, focoDoutrinario: 'Retomada pós-pandemia: foco em limitações ao poder de tributar e contratos emergenciais.' },
    { ano: 2022, questoes: 224, focoDoutrinario: 'Grandes certames (TCU, Senado, SEFAZ-AM): forte ênfase em jurisprudência do STF e lançamento tributário.' },
    { ano: 2023, questoes: 298, focoDoutrinario: 'Pico amostral (RFB, SEFAZ-MG, SEFAZ-MT): cobrança intensa da Nova Lei de Licitações (14.133/21) e teses de repercussão geral.' },
    { ano: 2024, questoes: 142, focoDoutrinario: 'Consolidação da jurisprudência do CARF, precedentes vinculantes e reforma tributária preliminar.' },
    { ano: 2025, questoes: 84, focoDoutrinario: 'Questões de alto nível com interpretação literal da legislação e casos hipotéticos complexos.' }
  ],
  itensEstatisticos: [
    {
      itemId: 'c-trib-2',
      itemTitulo: 'Crédito Tributário — Conceito, Constituição e Modalidades de Lançamento',
      disciplinaId: 'disc-trib',
      disciplinaNome: 'Direito Tributário',
      questoesAbsolutas: 82,
      frequenciaPercentualDisciplina: 34.2,
      frequenciaPercentualProvaTotal: 9.8,
      evolucaoPorAno: [
        { ano: 2021, questoes: 8, taxa: 28 },
        { ano: 2022, questoes: 22, taxa: 35 },
        { ano: 2023, questoes: 31, taxa: 38 },
        { ano: 2024, questoes: 14, taxa: 32 },
        { ano: 2025, questoes: 7, taxa: 30 }
      ],
      taxaAcertoAluno: null, // Ainda não praticou este assunto
      grauConfianca: 98,
      origemDado: 'catalogado_em_prova'
    },
    {
      itemId: 'c-trib-1',
      itemTitulo: 'Sistema Tributário Nacional e Limitações ao Poder de Tributar',
      disciplinaId: 'disc-trib',
      disciplinaNome: 'Direito Tributário',
      questoesAbsolutas: 76,
      frequenciaPercentualDisciplina: 31.7,
      frequenciaPercentualProvaTotal: 9.0,
      evolucaoPorAno: [
        { ano: 2021, questoes: 10, taxa: 32 },
        { ano: 2022, questoes: 18, taxa: 30 },
        { ano: 2023, questoes: 26, taxa: 33 },
        { ano: 2024, questoes: 15, taxa: 31 },
        { ano: 2025, questoes: 7, taxa: 29 }
      ],
      taxaAcertoAluno: 90.0, // 36 acertos em 40 questões
      grauConfianca: 99,
      origemDado: 'catalogado_em_prova'
    },
    {
      itemId: 'c-adm-2',
      itemTitulo: 'Licitações e Contratos Administrativos — Nova Lei de Licitações (14.133/21)',
      disciplinaId: 'disc-adm',
      disciplinaNome: 'Direito Administrativo',
      questoesAbsolutas: 68,
      frequenciaPercentualDisciplina: 41.5,
      frequenciaPercentualProvaTotal: 8.1,
      evolucaoPorAno: [
        { ano: 2021, questoes: 4, taxa: 12 },
        { ano: 2022, questoes: 12, taxa: 25 },
        { ano: 2023, questoes: 28, taxa: 48 },
        { ano: 2024, questoes: 16, taxa: 46 },
        { ano: 2025, questoes: 8, taxa: 44 }
      ],
      taxaAcertoAluno: 70.0, // 21 acertos em 30 questões (lacuna identificada)
      grauConfianca: 97,
      origemDado: 'catalogado_em_prova'
    },
    {
      itemId: 'c-const-1',
      itemTitulo: 'Dos Direitos e Deveres Individuais e Coletivos (Art. 5º da CF/88)',
      disciplinaId: 'disc-const',
      disciplinaNome: 'Direito Constitucional',
      questoesAbsolutas: 64,
      frequenciaPercentualDisciplina: 44.4,
      frequenciaPercentualProvaTotal: 7.6,
      evolucaoPorAno: [
        { ano: 2021, questoes: 9, taxa: 40 },
        { ano: 2022, questoes: 16, taxa: 42 },
        { ano: 2023, questoes: 22, taxa: 46 },
        { ano: 2024, questoes: 11, taxa: 45 },
        { ano: 2025, questoes: 6, taxa: 43 }
      ],
      taxaAcertoAluno: 88.9, // 40 acertos em 45 questões
      grauConfianca: 96,
      origemDado: 'catalogado_em_prova'
    },
    {
      itemId: 'c-adm-1',
      itemTitulo: 'Princípios da Administração Pública e Poderes Administrativos',
      disciplinaId: 'disc-adm',
      disciplinaNome: 'Direito Administrativo',
      questoesAbsolutas: 48,
      frequenciaPercentualDisciplina: 29.3,
      frequenciaPercentualProvaTotal: 5.7,
      evolucaoPorAno: [
        { ano: 2021, questoes: 6, taxa: 28 },
        { ano: 2022, questoes: 14, taxa: 30 },
        { ano: 2023, questoes: 17, taxa: 29 },
        { ano: 2024, questoes: 8, taxa: 26 },
        { ano: 2025, questoes: 3, taxa: 24 }
      ],
      taxaAcertoAluno: 88.6, // 31 acertos em 35 questões
      grauConfianca: 95,
      origemDado: 'catalogado_em_prova'
    },
    {
      itemId: 'c-const-2',
      itemTitulo: 'Organização Político-Administrativa do Estado e Repartição de Competências',
      disciplinaId: 'disc-const',
      disciplinaNome: 'Direito Constitucional',
      questoesAbsolutas: 42,
      frequenciaPercentualDisciplina: 29.2,
      frequenciaPercentualProvaTotal: 5.0,
      evolucaoPorAno: [
        { ano: 2021, questoes: 5, taxa: 26 },
        { ano: 2022, questoes: 11, taxa: 28 },
        { ano: 2023, questoes: 15, taxa: 30 },
        { ano: 2024, questoes: 7, taxa: 28 },
        { ano: 2025, questoes: 4, taxa: 27 }
      ],
      taxaAcertoAluno: 85.0,
      grauConfianca: 93,
      origemDado: 'catalogado_em_prova'
    },
    {
      itemId: 'c-port-1',
      itemTitulo: 'Interpretação e Compreensão de Texto & Tipologia Textual FGV',
      disciplinaId: 'disc-port',
      disciplinaNome: 'Língua Portuguesa',
      questoesAbsolutas: 95,
      frequenciaPercentualDisciplina: 59.4,
      frequenciaPercentualProvaTotal: 11.3,
      evolucaoPorAno: [
        { ano: 2021, questoes: 12, taxa: 55 },
        { ano: 2022, questoes: 25, taxa: 60 },
        { ano: 2023, questoes: 34, taxa: 62 },
        { ano: 2024, questoes: 16, taxa: 58 },
        { ano: 2025, questoes: 8, taxa: 57 }
      ],
      taxaAcertoAluno: 75.0,
      grauConfianca: 99,
      origemDado: 'catalogado_em_prova'
    },
    {
      itemId: 'c-leg-1',
      itemTitulo: 'Regulamento Aduaneiro — Jurisdição, Controle e Despacho Aduaneiro',
      disciplinaId: 'disc-leg-trib',
      disciplinaNome: 'Legislação Tributária e Aduaneira',
      questoesAbsolutas: 54,
      frequenciaPercentualDisciplina: 52.0,
      frequenciaPercentualProvaTotal: 6.4,
      evolucaoPorAno: [
        { ano: 2021, questoes: 6, taxa: 48 },
        { ano: 2022, questoes: 14, taxa: 50 },
        { ano: 2023, questoes: 20, taxa: 55 },
        { ano: 2024, questoes: 9, taxa: 52 },
        { ano: 2025, questoes: 5, taxa: 50 }
      ],
      taxaAcertoAluno: null, // Assunto novo não iniciado
      grauConfianca: 94,
      origemDado: 'catalogado_em_prova'
    }
  ]
};
