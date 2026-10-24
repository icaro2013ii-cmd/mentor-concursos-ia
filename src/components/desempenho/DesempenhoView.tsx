import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  calculateDisciplinePerformance, 
  formatMinutes 
} from '../../utils/studyCalculations';
import { 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  BookOpen, 
  Award, 
  AlertTriangle, 
  History, 
  PlusCircle, 
  RotateCcw,
  Sparkles,
  HelpCircle
} from 'lucide-react';

export const DesempenhoView: React.FC = () => {
  const { 
    concurso, 
    disciplinas, 
    assuntos, 
    sessoes, 
    abrirModalEstudo,
    carregarDadosExemplo,
    setActiveTab 
  } = useApp();

  const desempenhoDisciplinas = calculateDisciplinePerformance(disciplinas, assuntos, sessoes);

  // Totais reais
  const totalQuestoes = desempenhoDisciplinas.reduce((acc, d) => acc + d.totalQuestoes, 0);
  const totalAcertos = desempenhoDisciplinas.reduce((acc, d) => acc + d.totalAcertos, 0);
  const totalErros = totalQuestoes - totalAcertos;
  const taxaGeral = totalQuestoes > 0 ? Math.round((totalAcertos / totalQuestoes) * 100) : null;
  const totalMinutosEstudados = sessoes.reduce((acc, s) => acc + s.duracaoMinutos, 0);
  const revisoesConcluidas = sessoes.filter(s => s.tipo === 'revisao').length;

  // Assuntos com dados reais de questões
  const assuntosComQuestoes = assuntos
    .filter(a => a.questoesFeitas > 0 && (!a.isSugestaoIA || a.statusSugestao === 'aceita'))
    .map(a => ({
      ...a,
      taxa: Math.round((a.questoesAcertos / a.questoesFeitas) * 100)
    }));

  const pontosFortes = [...assuntosComQuestoes]
    .filter(a => a.taxa >= 75)
    .sort((a, b) => b.taxa - a.taxa)
    .slice(0, 5);

  const dificuldades = [...assuntosComQuestoes]
    .filter(a => a.taxa < 70)
    .sort((a, b) => a.taxa - b.taxa)
    .slice(0, 5);

  // Estado Vazio Estrito: se não houver dados reais de estudo ou questões
  const semDadosReais = sessoes.length === 0 && totalQuestoes === 0;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-900 mb-1">
              Métricas e Evolução Real
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Desempenho e Histórico
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Indicadores calculados exclusivamente com base nas suas sessões e questões resolvidas.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => abrirModalEstudo()}
              className="px-4 py-2.5 rounded-xl bg-blue-950 text-white font-semibold text-xs sm:text-sm hover:bg-blue-900 transition-colors shadow-sm flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 text-blue-300" />
              Registrar Sessão
            </button>
          </div>
        </div>
      </div>

      {semDadosReais ? (
        /* Estado Vazio com Orientação */
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
          <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-2">
            Nenhuma métrica registrada até o momento
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
            Conforme as diretrizes da plataforma, não inventamos dados ou estimativas artificiais. 
            Assim que você registrar sua primeira sessão de estudo ou resolver questões, os gráficos e relatórios serão gerados automaticamente.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => abrirModalEstudo()}
              className="w-full sm:w-auto px-5 py-2.5 bg-blue-950 text-white text-sm font-semibold rounded-xl hover:bg-blue-900 transition-colors"
            >
              Registrar Primeira Sessão
            </button>
            <button
              onClick={carregarDadosExemplo}
              className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-blue-800" />
              Ver Exemplo com Dados Reais de Demonstração
            </button>
          </div>
        </div>
      ) : (
        /* Apresentação dos Dados Reais */
        <div className="space-y-6">
          
          {/* Métricas Principais: Acertos, Erros, Horas, Revisões */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Taxa de Acertos e Volume */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold uppercase mb-2">
                <span>Taxa Geral de Acerto</span>
                <Award className="w-4 h-4 text-blue-900" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                {taxaGeral !== null ? `${taxaGeral}%` : 'Sem questões'}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {totalAcertos} acertos em {totalQuestoes} questões
              </div>
            </div>

            {/* Total Erros */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold uppercase mb-2">
                <span>Total de Erros</span>
                <XCircle className="w-4 h-4 text-rose-600" />
              </div>
              <div className="text-2xl font-extrabold text-rose-700">
                {totalErros}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {totalQuestoes > 0 
                  ? `${Math.round((totalErros / totalQuestoes) * 100)}% de taxa de erro` 
                  : 'Nenhum erro registrado'}
              </div>
            </div>

            {/* Tempo Acumulado Estudado */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold uppercase mb-2">
                <span>Tempo Líquido Estudado</span>
                <Clock className="w-4 h-4 text-blue-900" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                {formatMinutes(totalMinutosEstudados)}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {sessoes.length} {sessoes.length === 1 ? 'sessão registrada' : 'sessões registradas'}
              </div>
            </div>

            {/* Revisões Concluídas */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold uppercase mb-2">
                <span>Revisões Concluídas</span>
                <RotateCcw className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-extrabold text-emerald-700">
                {revisoesConcluidas}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                Ciclos de fixação executados
              </div>
            </div>

          </div>

          {/* Grid: Evolução por Disciplina + Pontos Fortes e Dificuldades */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Evolução por Disciplina */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Evolução por Disciplina
                </h2>
                <p className="text-xs text-slate-500">
                  Tempo estudado e aproveitamento percentual
                </p>
              </div>

              <div className="space-y-4">
                {desempenhoDisciplinas.map(d => (
                  <div key={d.disciplinaId} className="space-y-1.5 p-3 rounded-xl bg-slate-50/50 border border-slate-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">{d.disciplinaNome}</span>
                      <span className="font-bold text-slate-800">
                        {d.taxaAcerto !== null ? `${d.taxaAcerto}%` : 'Sem questões'}
                      </span>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          d.taxaAcerto === null
                            ? 'bg-slate-300'
                            : d.taxaAcerto >= 80
                              ? 'bg-emerald-600'
                              : d.taxaAcerto >= 65
                                ? 'bg-blue-900'
                                : 'bg-rose-600'
                        }`}
                        style={{ width: `${d.taxaAcerto || 0}%` }}
                      ></div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                      <span>{formatMinutes(d.tempoEstudadoMinutos)} estudados</span>
                      <span>
                        {d.totalQuestoes > 0 ? `${d.totalAcertos}/${d.totalQuestoes} certas` : '0 resolvidas'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pontos Fortes e Dificuldades */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  Diagnóstico: Pontos Fortes e Dificuldades
                </h2>
                <p className="text-xs text-slate-500">
                  Mapeamento dos tópicos com maior e menor índice de retenção
                </p>
              </div>

              {/* Dificuldades (precisam de reforço) */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-rose-700 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Prioridade de Reforço (Abaixo de 70%)
                </span>
                {dificuldades.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">Nenhum assunto com índice crítico identificado.</p>
                ) : (
                  <div className="space-y-1.5">
                    {dificuldades.map(item => (
                      <div key={item.id} className="p-2.5 rounded-lg bg-rose-50/60 border border-rose-200/70 flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-800 truncate max-w-[260px]">{item.titulo}</span>
                        <span className="font-bold text-rose-700 flex-shrink-0">
                          {item.taxa}% ({item.questoesAcertos}/{item.questoesFeitas})
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pontos Fortes */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Tópicos Dominados (75% ou mais)
                </span>
                {pontosFortes.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">Resolva mais questões para consolidar tópicos dominados.</p>
                ) : (
                  <div className="space-y-1.5">
                    {pontosFortes.map(item => (
                      <div key={item.id} className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-200/70 flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-800 truncate max-w-[260px]">{item.titulo}</span>
                        <span className="font-bold text-emerald-800 flex-shrink-0">
                          {item.taxa}% ({item.questoesAcertos}/{item.questoesFeitas})
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Histórico de Estudos (Timeline das Sessões Reais) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <History className="w-4 h-4 text-blue-900" />
                  Histórico de Sessões de Estudo
                </h2>
                <p className="text-xs text-slate-500">
                  Registro cronológico de dedicação e simulados
                </p>
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {sessoes.length} {sessoes.length === 1 ? 'registro' : 'registros'}
              </span>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {sessoes.map(sessao => (
                <div key={sessao.id} className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{sessao.disciplinaNome}</span>
                      <span className="text-slate-300">·</span>
                      <span className="font-semibold text-blue-900 uppercase text-[10px]">
                        {sessao.tipo === 'teoria' ? 'Teoria' : sessao.tipo === 'questoes' ? 'Questões' : 'Revisão'}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-500">{sessao.data}</span>
                    </div>
                    {sessao.observacoes && (
                      <p className="text-slate-600 italic">"{sessao.observacoes}"</p>
                    )}
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center flex-shrink-0">
                    <div className="text-right">
                      <span className="font-bold text-slate-900 block">{formatMinutes(sessao.duracaoMinutos)}</span>
                      {sessao.questoesFeitas > 0 ? (
                        <span className="text-slate-500 text-[11px]">
                          {sessao.questoesAcertos}/{sessao.questoesFeitas} acertos ({Math.round((sessao.questoesAcertos / sessao.questoesFeitas) * 100)}%)
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[11px]">Sem questões</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
