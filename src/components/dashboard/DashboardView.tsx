import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  calculateDaysRemaining, 
  calculateEditalProgress, 
  calculateDailyStudyMinutes, 
  calculatePendingReviewsCount,
  calculateDisciplinePerformance,
  generateStudyActivities,
  formatMinutes
} from '../../utils/studyCalculations';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Bot, 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  Target, 
  Plus, 
  FileText,
  Building2,
  Award,
  Layers,
  Play,
  CalendarCheck
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { 
    concurso, 
    disciplinas, 
    assuntos, 
    sessoes, 
    metaDiariaAtiva,
    setActiveTab, 
    abrirModalEstudo,
    abrirDetalheTarefaEstudo,
    carregarDadosExemplo 
  } = useApp();

  // Saudação dinâmica conforme o horário do dia
  const getSaudacao = () => {
    const hora = new Date().getHours();
    if (hora < 12) return 'Bom dia';
    if (hora < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  // Se não houver concurso cadastrado, exibe o estado vazio com orientações claras
  if (!concurso) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4">
        {/* Onboarding Empty State */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center shadow-xs">
          <div className="w-16 h-16 bg-blue-50 text-blue-900 rounded-2xl flex items-center justify-center mx-auto mb-6 ring-1 ring-blue-950/10">
            <Building2 className="w-8 h-8 text-blue-900" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
            {getSaudacao()}! Bem-vindo ao Mentor Concursos IA
          </h1>
          <p className="text-base text-slate-600 max-w-xl mx-auto leading-relaxed mb-8">
            Nenhum concurso está em preparação no momento. Para iniciar sua jornada estratégica, configure os dados do seu edital, banca, cargo e metas de estudo.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left mb-8">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider block mb-1">Passo 1</span>
              <h2 className="text-sm font-semibold text-slate-900 mb-1">Cadastrar Concurso</h2>
              <p className="text-xs text-slate-500">Informe órgão, banca, cargo pretendido e anexe o edital.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider block mb-1">Passo 2</span>
              <h2 className="text-sm font-semibold text-slate-900 mb-1">Análise do Edital</h2>
              <p className="text-xs text-slate-500">Fluxo em 7 etapas com identificação de leis e pesos.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider block mb-1">Passo 3</span>
              <h2 className="text-sm font-semibold text-slate-900 mb-1">Plano Adaptativo</h2>
              <p className="text-xs text-slate-500">Cumpra metas em 7 passos diários e acompanhe o domínio do edital.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setActiveTab('concurso')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-950 text-white font-semibold text-sm hover:bg-blue-900 transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-blue-300" />
              Configurar Meu Concurso
            </button>
            <button
              onClick={carregarDadosExemplo}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-blue-800" />
              Carregar Demonstração (Receita Federal)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Cálculos dinâmicos com dados reais
  const diasRestantes = calculateDaysRemaining(concurso.dataProva);
  const progresso = calculateEditalProgress(assuntos);
  const minutosHoje = calculateDailyStudyMinutes(sessoes);
  const metaMinutos = concurso.metaDiariaMinutos || 180;
  const percentualMeta = Math.min(100, Math.round((minutosHoje / metaMinutos) * 100));
  const revisoesPendentes = calculatePendingReviewsCount(assuntos);
  const { novo, revisoes, recuperacao } = generateStudyActivities(disciplinas, assuntos);
  const proximasAtividades = [...revisoes, ...novo, ...recuperacao].slice(0, 4);
  const desempenhoDisciplinas = calculateDisciplinePerformance(disciplinas, assuntos, sessoes);

  // Passos concluídos da meta ativa de hoje
  const passosConcluidosQtd = metaDiariaAtiva?.passos.filter(p => p.concluido).length || 0;
  const passosTotalQtd = metaDiariaAtiva?.passos.length || 7;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      
      {/* 1. Cabeçalho com Saudação e Concurso em Preparação */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-900 tracking-wide uppercase">
              <span>{getSaudacao()}, Concurseiro</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-500 font-normal">Plano de Preparação Ativo</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {concurso.nome}
            </h1>
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm text-slate-600">
              <span className="flex items-center gap-1.5 font-medium text-slate-800">
                <Award className="w-4 h-4 text-blue-800" />
                {concurso.cargo}
              </span>
              <span className="text-slate-300 hidden sm:inline">·</span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <Building2 className="w-4 h-4 text-slate-400" />
                Banca: <strong className="text-slate-800">{concurso.banca || 'Não definida'}</strong>
              </span>
              <span className="text-slate-300 hidden sm:inline">·</span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <Calendar className="w-4 h-4 text-slate-400" />
                Prova: <strong className="text-slate-800">{concurso.dataProva || 'A definir'}</strong>
              </span>
            </div>
          </div>

          {/* Destaque: Dias restantes para a prova */}
          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200/90 rounded-2xl p-4 sm:px-6">
            <div className="w-12 h-12 rounded-xl bg-blue-950 text-white flex items-center justify-center font-bold text-lg">
              {diasRestantes !== null ? (diasRestantes > 0 ? diasRestantes : 0) : '—'}
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {diasRestantes !== null && diasRestantes < 0 ? 'Status da Prova' : 'Contagem Regressiva'}
              </div>
              <div className="text-base font-bold text-slate-900">
                {diasRestantes === null
                  ? 'Data ainda não cadastrada'
                  : diasRestantes > 0
                    ? `${diasRestantes} dias até o exame`
                    : diasRestantes === 0
                      ? 'O grande dia é hoje!'
                      : 'Data da prova já expirou'}
              </div>
              {concurso.editalArquivoNome && (
                <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <FileText className="w-3.5 h-3.5 text-blue-700" />
                  <span className="truncate max-w-[170px]">{concurso.editalArquivoNome}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* NOVO DESTAQUE: META DE HOJE E BOTÃO PARA CONTINUAR DE ONDE PAROU (Seção 8) */}
      {metaDiariaAtiva && (
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 text-white rounded-2xl p-6 sm:p-7 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-900/60 px-2 py-0.5 rounded border border-blue-800">
                Meta do Dia em Execução
              </span>
              <span className="text-xs text-slate-300">
                {passosConcluidosQtd} de {passosTotalQtd} etapas concluídas
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {metaDiariaAtiva.disciplinaNome} — {metaDiariaAtiva.itemTitulo}
            </h2>

            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              {metaDiariaAtiva.justificativaMotor}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setActiveTab('plano')}
              className="px-6 py-3 rounded-xl bg-white text-blue-950 font-bold text-sm hover:bg-blue-50 transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-blue-950 text-blue-950" />
              <span>Continuar de Onde Parou</span>
            </button>
            <button
              onClick={() => setActiveTab('plano')}
              className="px-4 py-3 rounded-xl bg-blue-900/40 hover:bg-blue-900/70 text-white font-semibold text-xs border border-blue-800 transition-colors text-center"
            >
              Ver Plano Completo →
            </button>
          </div>
        </div>
      )}

      {/* Grid de Métricas Principais: 7. Meta Diária, 8. Tempo Estudado, 9. Progresso do Edital, 10. Revisões */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Meta Diária vs Tempo Estudado */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Estudo Hoje</span>
              <Clock className="w-4 h-4 text-blue-900" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900">
              {formatMinutes(minutosHoje)}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Meta: {formatMinutes(metaMinutos)} ({percentualMeta}%)
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <div className="w-full bg-slate-100 rounded-full h-2 mr-3 overflow-hidden">
              <div 
                className="bg-blue-950 h-2 rounded-full transition-all"
                style={{ width: `${percentualMeta}%` }}
              ></div>
            </div>
            <button
              onClick={() => abrirModalEstudo()}
              className="text-xs font-bold text-blue-950 hover:underline flex-shrink-0"
            >
              + Registrar
            </button>
          </div>
        </div>

        {/* 9. Progresso do Edital */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Cobertura do Edital</span>
              <Layers className="w-4 h-4 text-blue-900" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900">
              {progresso.percentual}%
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {progresso.concluidos} concluídos de {progresso.total} tópicos
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <div className="w-full bg-slate-100 rounded-full h-2 mr-2 overflow-hidden">
              <div 
                className="bg-emerald-600 h-2 rounded-full transition-all"
                style={{ width: `${progresso.percentual}%` }}
              ></div>
            </div>
            <button
              onClick={() => setActiveTab('plano')}
              className="text-xs font-semibold text-blue-950 hover:underline flex-shrink-0"
            >
              Detalhar
            </button>
          </div>
        </div>

        {/* 10. Revisões Pendentes */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Revisões Pendentes</span>
              <AlertCircle className={`w-4 h-4 ${revisoesPendentes > 0 ? 'text-amber-600' : 'text-slate-400'}`} />
            </div>
            <div className={`text-2xl font-extrabold ${revisoesPendentes > 0 ? 'text-amber-800' : 'text-slate-900'}`}>
              {revisoesPendentes}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {revisoesPendentes > 0 
                ? 'Itens com repetição espaçada no prazo' 
                : 'Nenhuma revisão atrasada'}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <button
              onClick={() => setActiveTab('plano')}
              className="text-xs font-semibold text-blue-950 hover:underline flex items-center gap-1"
            >
              Ver no Plano de Preparação <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 13. Acesso Rápido ao Mentor de IA */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider">Mentor de IA</span>
              <Bot className="w-4 h-4 text-blue-900" />
            </div>
            <div className="text-base font-bold text-slate-900">
              Orientador de Concursos
            </div>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Dúvidas de jurisprudência e análise de pegadinhas da banca para {concurso.cargo}.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100">
            <button
              onClick={() => setActiveTab('mentor')}
              className="w-full py-2 px-3 text-xs font-bold bg-blue-950 text-white hover:bg-blue-900 rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              Abrir Mentor IA
            </button>
          </div>
        </div>

      </div>

      {/* Grid Principal: 11. Próximas Atividades + 12. Desempenho por Disciplina */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 11. Próximas Atividades do Dia */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Próximas Atividades do Cronograma
              </h2>
              <p className="text-xs text-slate-500">
                Priorização adaptativa balanceando conteúdo virgem, repetição e reforço
              </p>
            </div>
            <button
              onClick={() => setActiveTab('plano')}
              className="text-xs font-semibold text-blue-950 hover:underline flex items-center gap-1"
            >
              Plano de Preparação <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {proximasAtividades.length === 0 ? (
            <div className="py-8 text-center text-slate-500 space-y-2">
              <Target className="w-8 h-8 mx-auto text-slate-300" />
              <p className="text-sm font-medium">Nenhuma atividade pendente no momento.</p>
              <p className="text-xs text-slate-400">Cadastre tópicos em Conteúdo Programático para gerar recomendações.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {proximasAtividades.map((atv) => {
                const itemAssunto = assuntos.find(a => a.id === atv.itemId);

                return (
                  <div
                    key={atv.id}
                    className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-slate-900">{atv.disciplinaNome}</span>
                        <span className="text-slate-300">·</span>
                        <span className={`text-[11px] font-semibold ${
                          atv.tipo === 'revisao' 
                            ? 'text-amber-800' 
                            : atv.tipo === 'recuperacao' 
                              ? 'text-rose-700' 
                              : 'text-blue-900'
                        }`}>
                          {atv.tipo === 'revisao' ? 'Revisão Espaçada' : atv.tipo === 'recuperacao' ? 'Reforço' : 'Conteúdo Novo'}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500">{atv.duracaoEstimadaMinutos} min</span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {atv.titulo}
                      </div>
                      <p className="text-xs text-slate-500 leading-snug">
                        {atv.justificativa}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                      {itemAssunto && (
                        <button
                          onClick={() => abrirDetalheTarefaEstudo(itemAssunto)}
                          className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors"
                        >
                          Ver Roteiro
                        </button>
                      )}
                      <button
                        onClick={() => abrirModalEstudo(atv.disciplinaId)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-950 text-white hover:bg-blue-900 transition-colors"
                      >
                        Iniciar
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 12. Desempenho por Disciplina */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Desempenho por Disciplina
              </h2>
              <p className="text-xs text-slate-500">
                Percentual real de acertos em questões
              </p>
            </div>
            <button
              onClick={() => setActiveTab('desempenho')}
              className="text-xs font-semibold text-blue-950 hover:underline"
            >
              Detalhar
            </button>
          </div>

          {desempenhoDisciplinas.length === 0 ? (
            <div className="py-8 text-center text-slate-500 space-y-2">
              <BookOpen className="w-8 h-8 mx-auto text-slate-300" />
              <p className="text-sm font-medium">Nenhuma disciplina cadastrada.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {desempenhoDisciplinas.map((d) => (
                <div key={d.disciplinaId} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 truncate max-w-[160px]" title={d.disciplinaNome}>
                      {d.disciplinaNome}
                    </span>
                    <span className="font-bold text-slate-900">
                      {d.taxaAcerto !== null ? `${d.taxaAcerto}%` : 'Sem questões'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        d.taxaAcerto === null
                          ? 'bg-slate-200'
                          : d.taxaAcerto >= 80
                            ? 'bg-emerald-600'
                            : d.taxaAcerto >= 65
                              ? 'bg-blue-900'
                              : 'bg-rose-600'
                      }`}
                      style={{ width: `${d.taxaAcerto || 0}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Peso {d.peso}</span>
                    <span>
                      {d.totalQuestoes > 0 
                        ? `${d.totalAcertos}/${d.totalQuestoes} acertos` 
                        : '0 resolvidas'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
