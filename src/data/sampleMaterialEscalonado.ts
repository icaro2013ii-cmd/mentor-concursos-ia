import { MaterialEscalonado, FonteVerificavel } from '../types';

export const FONTES_VERIFICAVEIS_PADRAO: FonteVerificavel[] = [
  {
    id: 'fonte-cf88',
    titulo: 'Constituição da República Federativa do Brasil de 1988 (Texto Compilado)',
    instituicao: 'Presidência da República / Secretaria-Geral / Subchefia para Assuntos Jurídicos',
    dataPublicacao: '05/10/1988 (Atualizada até a Emenda Constitucional nº 132/2023)',
    enderecoFonte: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    dataConsulta: '24/10/2026',
    dispositivoEspecifico: 'Art. 5º; Art. 21 a 24; Art. 37; Art. 145 a 156',
    statusVigencia: 'vigente',
    grauCerteza: 'confirmado',
    notaRigor: 'Texto oficial consolidado no Portal da Legislação da Presidência da República.'
  },
  {
    id: 'fonte-ctn',
    titulo: 'Código Tributário Nacional — Lei nº 5.172/1966',
    instituicao: 'Congresso Nacional / Presidência da República',
    dataPublicacao: '25/10/1966 (Recepcionado como Lei Complementar pela CF/88)',
    enderecoFonte: 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm',
    dataConsulta: '24/10/2026',
    dispositivoEspecifico: 'Art. 9º a 15; Art. 113 a 127; Art. 139 a 156',
    statusVigencia: 'vigente',
    grauCerteza: 'confirmado',
    notaRigor: 'Dispositivos recepcionados com status de lei complementar conforme Art. 146 da CF/88.'
  },
  {
    id: 'fonte-lei14133',
    titulo: 'Nova Lei de Licitações e Contratos Administrativos — Lei nº 14.133/2021',
    instituicao: 'Presidência da República / Casa Civil',
    dataPublicacao: '01/04/2021',
    enderecoFonte: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',
    dataConsulta: '24/10/2026',
    dispositivoEspecifico: 'Art. 74 (Inexigibilidade) e Art. 75 (Dispensa)',
    statusVigencia: 'vigente',
    grauCerteza: 'confirmado',
    notaRigor: 'Regime unificado obrigatório após a revogação definitiva da Lei 8.666/93 e Lei 10.520/02.'
  },
  {
    id: 'fonte-stf-jurisprudencia',
    titulo: 'Repositório Oficial de Súmulas Vinculantes e Repercussão Geral do STF',
    instituicao: 'Supremo Tribunal Federal',
    dataPublicacao: 'Compilação Atualizada 2026',
    enderecoFonte: 'https://portal.stf.jus.br/jurisprudencia/',
    dataConsulta: '24/10/2026',
    dispositivoEspecifico: 'Súmula Vinculante 5, 11, 14, 25; Tema 1.199 da Repercussão Geral',
    statusVigencia: 'vigente',
    grauCerteza: 'confirmado',
    notaRigor: 'Precedentes de eficácia vinculante e observância obrigatória pela Administração Pública.'
  }
];

export const MATERIAL_DIREITO_TRIBUTARIO: MaterialEscalonado = {
  resumoEstrategico: {
    status: 'concluido',
    tempoEstimadoMinutos: 25,
    ultimaAtualizacao: '24/10/2026',
    visaoGeral: 'O Sistema Tributário Nacional estrutura as competências impositivas dos entes federados (União, Estados, DF e Municípios), estabelecendo espécies tributárias, limitações expressas e garantias fundamentais ao contribuinte.',
    conceitosFundamentais: [
      'Tributo: prestação pecuniária compulsória, em moeda ou cujo valor nela se possa exprimir, que não constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa plenamente vinculada (CTN, Art. 3º).',
      'Teoria Pentapartida (STF): impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições especiais.',
      'Fato Gerador: situação abstrata prevista em lei que, ao se concretizar no plano fático, faz nascer a obrigação tributária principal.'
    ],
    regrasEssenciais: [
      'Legalidade Estrita (Art. 150, I, CF): Exigir ou aumentar tributo sem lei que o estabeleça é vedado (exceções parciais para II, IE, IPI, IOF na alteração de alíquotas).',
      'Anterioridade Anual vs Nonagesimal: Regra geral cumulatividade (exercício financeiro seguinte + 90 dias).',
      'Irretroatividade: Vedada cobrança de fatos geradores pretéritos (Art. 150, III, "a", CF).'
    ],
    pontosAtencao: [
      'Pegadinha recorrente da FGV: Confundir tributos imunes com tributos isentos (imunidade é constitucional; isenção é legal).',
      'A anterioridade nonagesimal incide inclusive sobre a revogação de benefícios ou incentivos fiscais (STF).',
      'Taxas não podem ter base de cálculo própria de impostos (Art. 145, § 2º, CF e Súmula Vinculante 29).'
    ],
    topicosMaisCobrados: [
      'Exceções aos princípios da anterioridade anual e nonagesimal (tabela de exceções clássica da FGV)',
      'Imunidade recíproca extensível a empresas públicas prestadoras de serviços públicos próprios (STF)',
      'Diferença entre taxa de polícia e preço público / tarifa (Súmula 545 do STF)'
    ]
  },
  aprofundamento: {
    status: 'em_leitura',
    tempoEstimadoMinutos: 45,
    ultimaAtualizacao: '24/10/2026',
    explicacaoCompleta: `O poder de tributar é corolário da soberania estatal, mas encontra barreiras intransponíveis nos direitos e garantias individuais (Art. 150 a 152 da CF/88), configurando verdadeiras cláusulas pétreas (Art. 60, § 4º, IV, CF).

A FGV exige do candidato a capacidade de articular a literalidade do texto constitucional com a jurisprudência pacificada do Supremo Tribunal Federal, especialmente no que tange aos limites da extrafiscalidade e às mitigações dos princípios da legalidade e anterioridade.

No crédito tributário, a constituição pelo lançamento (Art. 142 do CTN) vincula a autoridade fiscal. As modalidades de lançamento (ofício, declaração e homologação) possuem prazos decadenciais distintos, sendo que a ausência de pagamento antecipado no lançamento por homologação atrai a regra geral do Art. 173, I, do CTN (cinco anos a contar do primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido efetuado).`,
    exemplosPraticos: [
      {
        titulo: 'Caso Concreto: Majoração do IPI e Prazo de Vigência',
        caso: 'Decreto Presidencial publicado em 15 de novembro aumentou a alíquota do Imposto sobre Produtos Industrializados (IPI) sobre bebidas.',
        resolucao: 'O IPI constitui exceção à anterioridade anual, mas SUBMETE-SE à anterioridade nonagesimal (90 dias). Portanto, a nova alíquota só pode ser cobrada após 90 dias da publicação do Decreto (meados de fevereiro do ano seguinte).'
      },
      {
        titulo: 'Caso Concreto: IPTU de Imóvel da Infraero',
        caso: 'Município cobrou IPTU sobre imóvel de propriedade da Empresa Brasileira de Infraestrutura Aeroportuária (Infraero) utilizado exclusivamente na operação de pistas e terminais.',
        resolucao: 'O STF pacificou que a imunidade tributária recíproca se estende a empresas públicas e sociedades de economia mista que prestem serviço público de prestação obrigatória e exclusiva do Estado, em regime de não concorrência e sem finalidade lucrativa primária (RE 363.412).'
      }
    ],
    excecoesEDivergencias: [
      'Exceções à Legalidade na Alíquota: II, IE, IPI, IOF, CIDE-Combustíveis e ICMS-Combustíveis (monofásico).',
      'Exceções à Anterioridade Anual e Nonagesimal (Imediata): II, IE, IOF, Imposto Extraordinário de Guerra (IEG) e Empréstimo Compulsório por Calamidade/Guerra.',
      'Exceções APENAS à Anterioridade Anual (respeitam 90 dias): IPI, CIDE-Combustíveis, ICMS-Combustíveis e Contribuições para a Seguridade Social (Art. 195, § 6º).'
    ],
    quadroComparativo: [
      {
        aspecto: 'Natureza Jurídica',
        cenarioA: 'Imunidade: Hipótese de incompetência tributária absoluta fixada na Constituição.',
        cenarioB: 'Isenção: Dispensa legal do pagamento do tributo, decorrente do exercício da competência pelo ente.'
      },
      {
        aspecto: 'Revogação de Benefício',
        cenarioA: 'A revogação de isenção que resulte em aumento indireto de tributo submete-se ao princípio da anterioridade.',
        cenarioB: 'A alteração de prazo de recolhimento de obrigação tributária NÃO se submete à anterioridade (Súmula Vinculante 50).'
      }
    ],
    legislacaoAplicavelDetalhada: [
      {
        dispositivo: 'Art. 150, inciso III, "b" e "c" da CF/88',
        redacaoVigente: 'Sem prejuízo de outras garantias asseguradas ao contribuinte, é vedado à União, aos Estados, ao Distrito Federal e aos Municípios: III - cobrar tributos: b) no mesmo exercício financeiro em que haja sido publicada a lei que os instituiu ou aumentou; c) antes de decorridos noventa dias da data em que haja sido publicada a lei que os instituiu ou aumentou...',
        dataReferencia: 'Redação dada pela Emenda Constitucional nº 42/2003',
        statusVigencia: 'vigente',
        fonteOficialNome: 'Presidência da República / Portal da Legislação',
        fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art150iii',
        dataConsulta: '24/10/2026'
      },
      {
        dispositivo: 'Art. 151 do Código Tributário Nacional (CTN)',
        redacaoVigente: 'Suspendem a exigibilidade do crédito tributário: I - moratória; II - o depósito do seu montante integral; III - as reclamações e os recursos, nos termos das leis reguladoras do processo tributário administrativo; IV - a concessão de medida liminar em mandado de segurança; V - a concessão de medida liminar ou de tutela antecipada, em outras espécies de ação judicial; VI - o parcelamento.',
        dataReferencia: 'Lei nº 5.172/1966 com acréscimo da LC 104/2001',
        statusVigencia: 'vigente',
        fonteOficialNome: 'Código Tributário Nacional - Portal Planalto',
        fonteOficialUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm#art151',
        dataConsulta: '24/10/2026'
      }
    ],
    jurisprudenciaPertinente: [
      {
        tribunal: 'STF',
        tipo: 'Súmula Vinculante',
        numero: '50',
        enunciado: 'Norma legal que altera o prazo de recolhimento da obrigação tributária não se sujeita ao princípio da anterioridade.',
        impactoNaBanca: 'Cobrança direta e frequente nas provas da FGV para verificar se o candidato distingue aumento de tributo de mera antecipação da data de pagamento.'
      },
      {
        tribunal: 'STJ',
        tipo: 'Súmula',
        numero: '112',
        enunciado: 'O depósito somente suspende a exigibilidade do crédito tributário se for integral e em dinheiro.',
        impactoNaBanca: 'A banca costuma formular assertivas afirmando que fiança bancária ou seguro-garantia suspendem a exigibilidade (ERRADO: apenas garantem a execução fiscal).'
      }
    ],
    pegadinhasDaBanca: [
      {
        pegadinha: 'Afirmar que a CIDE-Combustíveis não se sujeita a nenhuma anterioridade.',
        comoBancaCobra: 'A FGV coloca que a redução e restabelecimento de alíquotas da CIDE é de eficácia imediata.',
        comoAcertar: 'Lembre-se: O restabelecimento da alíquota da CIDE-Combustíveis dispensa apenas a anterioridade ANUAL, mas é OBRIGATÓRIO respeitar a anterioridade NONAGESIMAL (90 dias).'
      },
      {
        pegadinha: 'Confundir Suspensão com Extinção do Crédito Tributário no Art. 151 vs 156 do CTN.',
        comoBancaCobra: 'Troca "dação em pagamento em bens imóveis" (Extinção) por causa de suspensão.',
        comoAcertar: 'Mnemônico consagrado: MODOPA (Moratória, Depósito, Processo administrativo, Liminar, Parcelamento) = Suspensão. Dação em pagamento = Extinção (Art. 156, XI).'
      }
    ]
  },
  sugestaoAprofundamentoIA: {
    sugerido: true,
    motivo: 'Assunto com maior peso no edital (Peso 3), incidência de 94% no histórico da banca FGV e indispensável para a prova discursiva de Auditor-Fiscal.',
    criterioComplexidade: 'alta'
  }
};
