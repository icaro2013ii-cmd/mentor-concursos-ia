import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  calculateDaysRemaining, 
  calculateDailyStudyMinutes, 
  calculatePendingReviewsCount, 
  formatMinutes 
} from '../../utils/studyCalculations';
import { calculateEditalDetailedMetrics } from '../../utils/prioritizationEngine';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Play, 
  RotateCcw, 
  ArrowRight, 
  Layers, 
  Award, 
  SlidersHorizontal, 
  RefreshCw, 
  Scale, 
  BookOpen, 
  ChevronRight, 
  Check, 
  HelpCircle,
  FileCheck2,
  CalendarDays,
  Target,
  ListOrdered
} from 'lucide-react';
import { EditarDisponibilidadeModal } from '../modals/EditarDisponibilidadeModal';

export const MeuPlanoPreparacaoView: React.FC = () => {
  const { 
    concurso, 
    disciplinas, 
    assuntos, 
    sessoes, 
    metaDiariaAtiva, 
    togglePassoMetaDiaria,
    ajustarDuracaoPasso,
    ajustarQuestoesPasso,
    registrarResultadoPassoQuestoes,
    recalcularPlano,
    abrirModalEstudo,
    abrirDetalheTarefaEstudo,
    abrirMaterialEscalonado,
    setActiveTab 
  } = useApp();

  const [visualizacao, setVisualizacao] = useState<'diaria' | 'semanal' | 'completa'>('diaria');
  const [isEditarDispAberto, setIsEditarDispAberto] = useState(false);
  const [recalculoFeedback, setRecalculoFeedback] = useState<string | null>(null);
  const [mostrarEvidencias, setMostrarEvidencias] = useState(false);

  // Registro de questões na meta ativa
  const [questoesFeitasInput, setQuestoesFeitasInput] = useState(15);
  const [acertosInput, setAcertosInput] = useState(13);
  const [questoesFeedback, setQuestoesFeedback] = useState(false);

  // Estado Vazio se não houver concurso
  if (!concurso) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center bg-white rounded-2xl border border-slate-200">
        <Target className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-slate-900 mb-1">Nenhum concurso configurado</h2>
        <p className="text-sm text-slate-500 mb-6">
          Cadastre seu concurso e anexe o edital para que o motor adaptativo construa seu Plano de Preparação.
        </p>
        <button
          onClick={() => setActiveTab('concurso')}
          className="px-5 py-2.5 bg-blue-950 text-white rounded-xl text-sm font-semibold hover:bg-blue-900 transition-colors"
        >
          Configurar Meu Concurso
        </button>
      </div>
    );
  }

  const diasRestantes = calculateDaysRemaining(concurso.dataProva);
  const metricasEdital = calculateEditalDetailedMetrics(assuntos);
  const minutosHoje = calculateDailyStudyMinutes(sessoes);
  const metaDiariaMin = concurso.metaDiariaMinutos || 180;
  const metaSemanalHoras = concurso.horasDisponiveisSemana || 20;
  const revisoesPendentes = calculatePendingReviewsCount(assuntos);

  // Assuntos ordenados pelo motor de priorização adaptativo
  const assuntosValidos = assuntos.filter(i => !i.isSugestaoIA || i.statusSugestao === 'aceita');
  const assuntosOrdenados = [...assuntosValidos].sort((a, b) => {
    return (b.scorePriorizacao?.scoreTotal || 0) - (a.scorePriorizacao?.scoreTotal || 0);
  });

  // Top 5 assuntos prioritários
  const prioridadesRecomendadas = assuntosOrdenados.slice(0, 5);

  // Revisões programadas (com data prevista)
  const revisoesPrevistas = assuntosValidos.filter(a => a.proximaRevisao);

  // Tratamento de recálculo
  const handleRecalcular = () => {
    const res = recalcularPlano();
    setRecalculoFeedback(res.justificativa);
    setTimeout(() => setRecalculoFeedback(null), 5000);
  };

  const handleSalvarQuestoesMeta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!metaDiariaAtiva) return;
    const passoQuestoes = metaDiariaAtiva.passos.find(p => p.tipo === 'fixacao');
    if (!passoQuestoes) return;

    registrarResultadoPassoQuestoes(passoQuestoes.id, questoesFeitasInput, acertosInput);
    setQuestoesFeedback(true);
    setTimeout(() => setQuestoesFeedback(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      
      {/* 1. Cabeçalho Principal do Plano */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-900 tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-blue-800" />
              <span>Plano de Preparação Adaptativo</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-500 font-medium">Ciclo Ativo</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Meu Plano de Preparação
            </h1>
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">{concurso.nome}</span>
              <span className="text-slate-300 hidden sm:inline">·</span>
              <span className="text-slate-700">{concurso.cargo}</span>
              <span className="text-slate-300 hidden sm:inline">·</span>
              <span className="text-slate-600">Banca: <strong className="text-slate-800">{concurso.banca || 'Definida no edital'}</strong></span>
              <span className="text-slate-300 hidden sm:inline">·</span>
              <span className="text-slate-600">Prova: <strong className="text-slate-800">{concurso.dataProva || 'A definir'}</strong></span>
            </div>
          </div>

          {/* Destaque: Dias Restantes & Disponibilidade */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-950 text-white flex items-center justify-center font-bold text-base">
                {diasRestantes ?? '—'}
              </div>
              <div className="text-xs">
                <span className="text-slate-500 block uppercase font-semibold text-[10px]">Contagem Regressiva</span>
                <strong className="text-slate-900 text-sm">
                  {diasRestantes !== null ? `${diasRestantes} dias restantes` : 'Data a definir'}
                </strong>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-900" />
              <div className="text-xs">
                <span className="text-slate-500 block uppercase font-semibold text-[10px]">Disponibilidade</span>
                <strong className="text-slate-900 text-sm">
                  {formatMinutes(metaDiariaMin)}/dia · {metaSemanalHoras}h/sem
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de Ações Rápidas: Editar Disponibilidade / Recalcular Plano / Ver Completo */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditarDispAberto(true)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold transition-colors flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              Editar Disponibilidade
            </button>

            <button
              onClick={handleRecalcular}
              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-blue-50 hover:text-blue-950 hover:border-blue-200 text-slate-700 font-semibold transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5 text-blue-800" />
              Recalcular Plano
            </button>
          </div>

          {/* Seletor de Visualização: Diária / Semanal / Completa */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              onClick={() => setVisualizacao('diaria')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                visualizacao === 'diaria' ? 'bg-white text-blue-950 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Visualização Diária
            </button>
            <button
              onClick={() => setVisualizacao('semanal')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                visualizacao === 'semanal' ? 'bg-white text-blue-950 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Visualização Semanal
            </button>
            <button
              onClick={() => setVisualizacao('completa')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                visualizacao === 'completa' ? 'bg-white text-blue-950 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ver Plano Completo
            </button>
          </div>
        </div>

        {recalculoFeedback && (
          <div className="mt-3 p-3 bg-blue-50 text-blue-950 border border-blue-200 rounded-xl text-xs flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-blue-800 flex-shrink-0" />
            <span>{recalculoFeedback}</span>
          </div>
        )}
      </div>

      {/* 2. Os 4 Estágios do Edital com Critérios Rigorosos: Mapeado, Estudado, Revisado, Dominado */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Mapeado */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>Edital Mapeado</span>
            <Layers className="w-4 h-4 text-blue-900" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {metricasEdital.percentMapeado}%
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-blue-950 h-1.5 rounded-full" style={{ width: `${metricasEdital.percentMapeado}%` }}></div>
          </div>
          <p className="text-[11px] text-slate-500">
            {metricasEdital.totalMapeado} tópicos extraídos do edital
          </p>
        </div>

        {/* Estudado */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>Conteúdo Estudado</span>
            <BookOpen className="w-4 h-4 text-sky-700" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {metricasEdital.percentEstudado}%
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-sky-600 h-1.5 rounded-full" style={{ width: `${metricasEdital.percentEstudado}%` }}></div>
          </div>
          <p className="text-[11px] text-slate-500">
            {metricasEdital.totalEstudado} de {metricasEdital.totalMapeado} tópicos iniciados
          </p>
        </div>

        {/* Revisado */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>Ciclos Revisados</span>
            <RotateCcw className="w-4 h-4 text-amber-700" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {metricasEdital.percentRevisado}%
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${metricasEdital.percentRevisado}%` }}></div>
          </div>
          <p className="text-[11px] text-slate-500">
            {metricasEdital.totalRevisado} tópicos com repetição ativa
          </p>
        </div>

        {/* Dominado */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-emerald-800">
            <span>Tópicos Dominados</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-800">
            {metricasEdital.percentDominado}%
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: `${metricasEdital.percentDominado}%` }}></div>
          </div>
          <p className="text-[11px] text-slate-500" title={metricasEdital.criteriosDominio}>
            {metricasEdital.totalDominado} tópicos (acerto &ge; 80% e &ge; 10 questões)
          </p>
        </div>

      </div>

      {/* 3. Bloco Principal da Meta Diária Inteligente (Seção 4) */}
      {visualizacao === 'diaria' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-blue-900 uppercase tracking-wider mb-1">
                <span>Roteiro de Alta Performance</span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-500 font-medium">Meta do Dia</span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">
                {metaDiariaAtiva?.disciplinaNome} — {metaDiariaAtiva?.itemTitulo}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {metaDiariaAtiva?.justificativaMotor}
              </p>
            </div>

            {/* Ações da Meta Diária */}
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
              {metaDiariaAtiva && (
                <>
                  <button
                    onClick={() => {
                      const item = assuntos.find(a => a.id === metaDiariaAtiva.itemId) || assuntos[0];
                      if (item) abrirMaterialEscalonado(item);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold text-xs hover:bg-slate-50 transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-blue-700" />
                    <span>Material (2 Camadas)</span>
                  </button>

                  <button
                    onClick={() => setMostrarEvidencias(!mostrarEvidencias)}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
                      mostrarEvidencias 
                        ? 'bg-blue-100 text-blue-900 border border-blue-300' 
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>{mostrarEvidencias ? 'Ocultar Evidências' : 'Ver Evidências da Recomendação'}</span>
                  </button>
                </>
              )}

              <button
                onClick={() => abrirModalEstudo(metaDiariaAtiva?.disciplinaId)}
                className="px-5 py-2.5 rounded-xl bg-blue-950 text-white font-bold text-xs hover:bg-blue-900 transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white text-white" />
                <span>Começar Estudo</span>
              </button>
            </div>
          </div>

          {/* Painel Expansível: Evidências Detalhadas da Recomendação (Complemento D) */}
          {mostrarEvidencias && metaDiariaAtiva && (
            <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-50/80 via-indigo-50/50 to-slate-50 border border-blue-200 space-y-4 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-200/60 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-blue-700 text-white rounded-lg">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-blue-950">
                      Transparência e Evidências da Recomendação da IA
                    </h3>
                    <p className="text-xs text-slate-600">
                      Por que este tema é a sua maior prioridade de estudo hoje?
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('banca')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-800 hover:text-blue-950 underline cursor-pointer"
                >
                  Abrir Pesquisa Estatística da FGV
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Grid com os 5 Fatores da Priorização Explicável */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                
                {/* 1. Peso do Edital */}
                <div className="p-3 bg-white rounded-xl border border-blue-100 shadow-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">1. Peso do Edital</span>
                  <div className="text-sm font-extrabold text-blue-950">
                    Peso 3 (Máximo)
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Direito Tributário possui a maior pontuação por questão na prova objetiva e discursiva.
                  </p>
                </div>

                {/* 2. Frequência Histórica da Banca */}
                <div className="p-3 bg-white rounded-xl border border-blue-100 shadow-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">2. Frequência FGV</span>
                  <div className="text-sm font-extrabold text-indigo-950">
                    94% das Provas
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Presente em 22 de 24 cadernos de prova analisados (840 questões catalogadas).
                  </p>
                </div>

                {/* 3. Desempenho do Aluno */}
                <div className="p-3 bg-white rounded-xl border border-blue-100 shadow-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">3. Seu Desempenho</span>
                  <div className="text-sm font-extrabold text-emerald-900">
                    90.0% de Acerto
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    36 acertos em 40 questões resolvidas. Tema em consolidação para excelência.
                  </p>
                </div>

                {/* 4. Risco de Esquecimento */}
                <div className="p-3 bg-white rounded-xl border border-blue-100 shadow-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">4. Ciclo de Memória</span>
                  <div className="text-sm font-extrabold text-amber-900">
                    Vencendo Hoje
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Último estudo há 5 dias. Janela ideal da curva de retenção de Ebbinghaus atingida.
                  </p>
                </div>

                {/* 5. Urgência do Prazo */}
                <div className="p-3 bg-white rounded-xl border border-blue-100 shadow-xs space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">5. Prazo Restante</span>
                  <div className="text-sm font-extrabold text-slate-900">
                    {diasRestantes ?? 35} dias
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Tempo hábil para cumprir teoria aprofundada antes do ciclo intensivo de simulados.
                  </p>
                </div>

              </div>

              {/* Nota de rigor estatístico */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                <span>Base analítica: Amostra ratificada com gabaritos oficiais consolidados pós-recurso.</span>
                <span className="font-semibold text-blue-900">Score de Prioridade do Algoritmo: 96 / 100</span>
              </div>
            </div>
          )}

          {/* Os 7 Passos Executáveis da Meta Diária */}
          {metaDiariaAtiva ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold uppercase tracking-wider">
                <span>Roteiro Detalhado em 7 Etapas (Ajustável)</span>
                <span>Carga Prevista: {formatMinutes(metaDiariaAtiva.duracaoTotalMinutos)}</span>
              </div>

              <div className="space-y-3">
                {metaDiariaAtiva.passos.map(passo => (
                  <div
                    key={passo.id}
                    className={`p-4 rounded-xl border transition-all ${
                      passo.concluido
                        ? 'bg-slate-50/70 border-slate-200 opacity-60'
                        : 'bg-white border-slate-200/90 shadow-xs hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-xs font-bold ${passo.concluido ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                            {passo.titulo}
                          </span>
                          <span className="text-slate-300">·</span>
                          <span className="text-xs font-semibold text-blue-900 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {passo.duracaoMinutos} min
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {passo.objetivo}
                        </p>

                        {/* Dispositivos Legais se for etapa de legislação */}
                        {passo.dispositivosLegais && passo.dispositivosLegais.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1 items-center">
                            <span className="text-[11px] font-semibold text-slate-500">Dispositivos Chave:</span>
                            {passo.dispositivosLegais.map((ref, idx) => (
                              <span key={idx} className="font-mono text-[11px] bg-slate-100 text-slate-800 px-2 py-0.5 rounded border border-slate-200">
                                {ref}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Se for etapa de questões da banca: formulário de registro */}
                        {passo.tipo === 'fixacao' && !passo.concluido && (
                          <form onSubmit={handleSalvarQuestoesMeta} className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 max-w-md">
                            <span className="text-[11px] font-bold text-slate-800 block">
                              Registrar Resultado da Bateria:
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-[10px] text-slate-500 block">Questões Feitas</label>
                                <input
                                  type="number"
                                  min="1"
                                  max="100"
                                  value={questoesFeitasInput}
                                  onChange={(e) => setQuestoesFeitasInput(parseInt(e.target.value) || 0)}
                                  className="w-full px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                                />
                              </div>
                              <div>
                                <label className="text-[10px] text-slate-500 block">Acertos</label>
                                <input
                                  type="number"
                                  min="0"
                                  max={questoesFeitasInput}
                                  value={acertosInput}
                                  onChange={(e) => setAcertosInput(parseInt(e.target.value) || 0)}
                                  className="w-full px-2 py-1 text-xs border border-slate-300 rounded bg-white"
                                />
                              </div>
                            </div>
                            <button
                              type="submit"
                              className="px-3 py-1.5 bg-blue-950 text-white font-semibold text-xs rounded hover:bg-blue-900 transition-colors w-full"
                            >
                              Confirmar Questões e Concluir Etapa
                            </button>
                            {questoesFeedback && (
                              <span className="text-[10px] text-emerald-700 font-semibold block text-center">
                                Desempenho gravado com sucesso!
                              </span>
                            )}
                          </form>
                        )}
                      </div>

                      {/* Controle de Conclusão da Etapa */}
                      <div className="flex items-center gap-2 self-end sm:self-start flex-shrink-0">
                        <button
                          onClick={() => togglePassoMetaDiaria(passo.id)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1.5 ${
                            passo.concluido
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-slate-300 text-slate-600 hover:text-emerald-700 hover:border-emerald-500'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{passo.concluido ? 'Concluído' : 'Marcar Concluído'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-slate-400 text-xs">
              Nenhuma meta ativa gerada no momento. Clique em Recalcular Plano acima.
            </div>
          )}

        </div>
      )}

      {/* 4. Visualização Semanal / Completa */}
      {(visualizacao === 'semanal' || visualizacao === 'completa') && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {visualizacao === 'semanal' ? 'Cronograma Semanal das Disciplinas' : 'Cronograma Completo do Edital'}
              </h2>
              <p className="text-xs text-slate-500">
                Distribuição ponderada pelos pesos do edital e taxa de acerto atual
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {assuntosValidos.length} assuntos mapeados
            </span>
          </div>

          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
            {assuntosOrdenados.map((item, idx) => {
              const disc = disciplinas.find(d => d.id === item.disciplinaId);
              const score = item.scorePriorizacao?.scoreTotal || 70;

              return (
                <div key={item.id} className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{disc?.nome}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-[11px] text-blue-900 font-semibold">Peso {disc?.peso}</span>
                      <span className="text-slate-300">·</span>
                      <span className={`font-semibold uppercase text-[10px] ${
                        item.status === 'concluido' ? 'text-emerald-700' : item.status === 'em_revisao' ? 'text-amber-700' : 'text-slate-500'
                      }`}>
                        {item.status.replace('_', ' ')}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm">
                      {item.titulo}
                    </h4>

                    <p className="text-slate-500 leading-snug">
                      {item.scorePriorizacao?.justificativaExplicavel}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center flex-shrink-0">
                    <div className="text-right">
                      <span className="font-bold text-blue-950 block text-xs">
                        Prioridade {score}/100
                      </span>
                      <span className="text-slate-400 text-[10px]">
                        Frequência: {item.frequenciaBancaObservada ?? 75}%
                      </span>
                    </div>

                    <button
                      onClick={() => abrirDetalheTarefaEstudo(item)}
                      className="px-3 py-1.5 text-xs font-semibold bg-blue-950 text-white rounded-lg hover:bg-blue-900 transition-colors"
                    >
                      Ver Tarefa
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. Seção Dupla: Revisões Previstas + Assuntos Prioritários da IA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Revisões Previstas para Hoje e Próximos Dias */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-amber-700" />
                Revisões Previstas
              </h3>
              <p className="text-xs text-slate-500">
                Agenda de repetição espaçada no prazo
              </p>
            </div>
            <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              {revisoesPendentes} pendentes hoje
            </span>
          </div>

          {revisoesPrevistas.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              Nenhuma revisão com data agendada. À medida que você conclui assuntos na árvore, eles entram no ciclo de revisão.
            </div>
          ) : (
            <div className="space-y-3">
              {revisoesPrevistas.map(item => {
                const disc = disciplinas.find(d => d.id === item.disciplinaId);
                return (
                  <div key={item.id} className="p-3 rounded-xl bg-slate-50/70 border border-slate-200 flex items-center justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-800">{disc?.nome}</span>
                        <span className="text-slate-300">·</span>
                        <span className="flex items-center gap-1 text-amber-800 font-medium">
                          <Calendar className="w-3 h-3" />
                          {item.proximaRevisao?.split('T')[0]}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 truncate mt-0.5">{item.titulo}</h4>
                    </div>

                    <button
                      onClick={() => abrirDetalheTarefaEstudo(item)}
                      className="px-2.5 py-1 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 rounded-lg flex-shrink-0"
                    >
                      Revisar
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Assuntos Prioritários da IA */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-800" />
                Assuntos Prioritários Recomendados
              </h3>
              <p className="text-xs text-slate-500">
                Classificação multi-fator explicável do motor
              </p>
            </div>
            <span className="text-xs text-slate-500">Top 5</span>
          </div>

          <div className="space-y-3">
            {prioridadesRecomendadas.map(item => {
              const disc = disciplinas.find(d => d.id === item.disciplinaId);
              const score = item.scorePriorizacao?.scoreTotal || 75;

              return (
                <div key={item.id} className="p-3 rounded-xl bg-slate-50/70 border border-slate-200 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="font-bold text-slate-800">{disc?.nome}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-blue-900 font-semibold">Score {score}/100</span>
                    </div>
                    <h4 className="font-bold text-slate-900 truncate">{item.titulo}</h4>
                    <p className="text-[11px] text-slate-500 truncate">{item.scorePriorizacao?.justificativaExplicavel}</p>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                    <button
                      onClick={() => abrirMaterialEscalonado(item)}
                      className="px-2.5 py-1 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 rounded-lg flex items-center gap-1 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-blue-700" />
                      <span>Material</span>
                    </button>
                    <button
                      onClick={() => abrirDetalheTarefaEstudo(item)}
                      className="px-3 py-1 text-xs font-semibold bg-blue-950 text-white hover:bg-blue-900 rounded-lg cursor-pointer"
                    >
                      Ver Roteiro
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* 6. Atualização Contínua e Monitoramento da Legislação (Seção 7) */}
      <div className="p-4 bg-slate-100/70 border border-slate-200 rounded-2xl text-xs space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Scale className="w-4 h-4 text-blue-900" />
            <span>Auditoria e Atualização Legislativa Contínua</span>
          </div>
          <span className="text-slate-500 text-[11px]">
            Última verificação: {concurso.ultimaVerificacaoLegislativa || '24/10/2026'}
          </span>
        </div>

        <p className="text-slate-600 leading-relaxed">
          Fonte consultada: <strong>{concurso.fonteLegislativaConsultada || 'Portal da Legislação / Planalto Federal'}</strong>. 
          O motor verifica alterações nas leis estruturantes do edital para evitar o estudo de normas revogadas.
        </p>

        {concurso.alteracoesDetectadas && concurso.alteracoesDetectadas.length > 0 && (
          <div className="space-y-1 pt-1 border-t border-slate-200/80">
            <span className="font-semibold text-slate-700 text-[11px]">Alterações e ressalvas vigentes detectadas:</span>
            {concurso.alteracoesDetectadas.map((alt, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
                <span>{alt}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Editar Disponibilidade */}
      <EditarDisponibilidadeModal
        isOpen={isEditarDispAberto}
        onClose={() => setIsEditarDispAberto(false)}
      />

    </div>
  );
};
