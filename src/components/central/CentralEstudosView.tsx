import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { generateStudyActivities, formatMinutes } from '../../utils/studyCalculations';
import { AtividadeRecomendada } from '../../types';
import { 
  Target, 
  Sparkles, 
  Clock, 
  RotateCcw, 
  AlertTriangle, 
  BookOpen, 
  CheckCircle2, 
  Play, 
  Calendar,
  Layers,
  ArrowRight,
  Info
} from 'lucide-react';

export const CentralEstudosView: React.FC = () => {
  const { 
    concurso, 
    disciplinas, 
    assuntos, 
    sessoes, 
    abrirModalEstudo, 
    atualizarStatusAssunto,
    setActiveTab
  } = useApp();

  const [atividadesConcluidasHoje, setAtividadesConcluidasHoje] = useState<Record<string, boolean>>({});

  const { novo, revisoes, recuperacao } = generateStudyActivities(disciplinas, assuntos);

  const marcarConcluida = (atv: AtividadeRecomendada) => {
    setAtividadesConcluidasHoje(prev => ({
      ...prev,
      [atv.id]: !prev[atv.id]
    }));
    // Se marcou como concluído e era revisão ou novo, atualiza status
    if (!atividadesConcluidasHoje[atv.id]) {
      if (atv.tipo === 'novo') {
        atualizarStatusAssunto(atv.itemId, 'em_andamento');
      } else if (atv.tipo === 'revisao') {
        atualizarStatusAssunto(atv.itemId, 'concluido');
      }
    }
  };

  if (!concurso) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center bg-white rounded-2xl border border-slate-200">
        <Target className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-slate-900 mb-1">Nenhum concurso configurado</h2>
        <p className="text-sm text-slate-500 mb-6">
          Configure seu concurso e adicione disciplinas para gerar a rota inteligente de estudos.
        </p>
        <button
          onClick={() => setActiveTab('concurso')}
          className="px-5 py-2.5 bg-blue-950 text-white rounded-xl text-sm font-semibold hover:bg-blue-900 transition-colors"
        >
          Configurar Concurso
        </button>
      </div>
    );
  }

  const totalMinutosEstimados = [...novo, ...revisoes, ...recuperacao]
    .filter(a => !atividadesConcluidasHoje[a.id])
    .reduce((acc, curr) => acc + curr.duracaoEstimadaMinutos, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-900 mb-1">
              Ciclo Diário Inteligente
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Central de Estudos
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Distribuição estratégica do seu dia: avanço de conteúdo, repetição espaçada e blindagem de falhas.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs">
            <Clock className="w-4 h-4 text-blue-900" />
            <div>
              <span className="text-slate-500 block">Carga Estimada do Dia:</span>
              <strong className="text-slate-900 text-sm">{formatMinutes(totalMinutosEstimados)}</strong>
            </div>
          </div>
        </div>

        {/* Informative Note for Phase 1 */}
        <div className="mt-4 p-3 bg-blue-50/70 border border-blue-200/80 rounded-xl flex items-start gap-2.5 text-xs text-blue-950">
          <Info className="w-4 h-4 text-blue-800 flex-shrink-0 mt-0.5" />
          <p>
            <strong>Arquitetura de Priorização:</strong> Estes módulos estão preparados para receber a inteligência automatizada dos pesos do edital e da curva de retenção de Ebbinghaus nas próximas fases.
          </p>
        </div>
      </div>

      {/* As Três Áreas Independentes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ÁREA 1: Conteúdo Novo */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-950 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-blue-900" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">1. Conteúdo Novo</h2>
                  <span className="text-[11px] text-slate-500">Avanço da matéria virgem</span>
                </div>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                {novo.length}
              </span>
            </div>

            {novo.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                Nenhum tópico novo pendente. Todos os itens foram iniciados ou não foram cadastrados.
              </div>
            ) : (
              <div className="space-y-3">
                {novo.map(atv => (
                  <CardAtividade
                    key={atv.id}
                    atividade={atv}
                    concluida={!!atividadesConcluidasHoje[atv.id]}
                    onToggleConcluida={() => marcarConcluida(atv)}
                    onIniciar={() => abrirModalEstudo(atv.disciplinaId)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ÁREA 2: Revisões Programadas */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-900 flex items-center justify-center">
                  <RotateCcw className="w-4 h-4 text-amber-700" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">2. Revisões Programadas</h2>
                  <span className="text-[11px] text-slate-500">Repetição espaçada no prazo</span>
                </div>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                {revisoes.length}
              </span>
            </div>

            {revisoes.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                Nenhuma revisão agendada para hoje. As revisões são criadas conforme você conclui tópicos na árvore.
              </div>
            ) : (
              <div className="space-y-3">
                {revisoes.map(atv => (
                  <CardAtividade
                    key={atv.id}
                    atividade={atv}
                    concluida={!!atividadesConcluidasHoje[atv.id]}
                    onToggleConcluida={() => marcarConcluida(atv)}
                    onIniciar={() => abrirModalEstudo(atv.disciplinaId)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ÁREA 3: Recuperação de Dificuldades */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-900 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-rose-700" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">3. Recuperação de Falhas</h2>
                  <span className="text-[11px] text-slate-500">Tópicos com índice &lt; 70%</span>
                </div>
              </div>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-900">
                {recuperacao.length}
              </span>
            </div>

            {recuperacao.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                Nenhuma matéria com taxa de erro elevada no momento. Continue resolvendo questões para calibrar.
              </div>
            ) : (
              <div className="space-y-3">
                {recuperacao.map(atv => (
                  <CardAtividade
                    key={atv.id}
                    atividade={atv}
                    concluida={!!atividadesConcluidasHoje[atv.id]}
                    onToggleConcluida={() => marcarConcluida(atv)}
                    onIniciar={() => abrirModalEstudo(atv.disciplinaId)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

interface CardAtividadeProps {
  atividade: AtividadeRecomendada;
  concluida: boolean;
  onToggleConcluida: () => void;
  onIniciar: () => void;
}

const CardAtividade: React.FC<CardAtividadeProps> = ({
  atividade,
  concluida,
  onToggleConcluida,
  onIniciar
}) => {
  return (
    <div className={`p-3.5 rounded-xl border transition-all ${
      concluida 
        ? 'bg-slate-50/60 border-slate-200 opacity-60' 
        : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-xs'
    }`}>
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="font-bold text-slate-900 truncate max-w-[130px]">{atividade.disciplinaNome}</span>
            <span className="text-slate-300">·</span>
            <span className={`font-semibold ${
              atividade.prioridade === 'alta' ? 'text-rose-700' : 'text-slate-600'
            }`}>
              {atividade.prioridade.toUpperCase()}
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-500">{atividade.duracaoEstimadaMinutos}m</span>
          </div>

          <h3 className={`text-xs font-bold leading-snug ${
            concluida ? 'line-through text-slate-400' : 'text-slate-900'
          }`}>
            {atividade.titulo}
          </h3>

          <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
            {atividade.justificativa}
          </p>
        </div>

        <button
          onClick={onToggleConcluida}
          className={`p-1.5 rounded-lg border transition-colors flex-shrink-0 ${
            concluida 
              ? 'bg-emerald-600 border-emerald-600 text-white' 
              : 'border-slate-300 text-slate-400 hover:text-emerald-700 hover:border-emerald-500'
          }`}
          title={concluida ? 'Marcar como não concluída' : 'Marcar como concluída hoje'}
        >
          <CheckCircle2 className="w-4 h-4" />
        </button>
      </div>

      {!concluida && (
        <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] text-slate-400">Meta: {atividade.duracaoEstimadaMinutos} minutos</span>
          <button
            onClick={onIniciar}
            className="text-xs font-bold text-blue-950 hover:underline flex items-center gap-1"
          >
            <Play className="w-3 h-3 fill-blue-950" />
            Iniciar
          </button>
        </div>
      )}
    </div>
  );
};
