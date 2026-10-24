import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AssuntoItem } from '../../types';
import { 
  X, 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  Scale, 
  Play, 
  HelpCircle, 
  Check, 
  Edit2, 
  Flame, 
  Layers,
  Sparkles,
  FileCheck2,
  AlertCircle
} from 'lucide-react';
import { buildSmartDailyGoal } from '../../utils/prioritizationEngine';
import { formatMinutes } from '../../utils/studyCalculations';

export const DetalheTarefaEstudoModal: React.FC = () => {
  const { 
    assuntoSelecionadoParaEstudo, 
    fecharDetalheTarefaEstudo, 
    disciplinas, 
    concurso, 
    adicionarSessaoEstudo,
    abrirModalEstudo 
  } = useApp();

  const [questoesFeitasLocal, setQuestoesFeitasLocal] = useState<number>(15);
  const [acertosLocal, setAcertosLocal] = useState<number>(12);
  const [sessaoRegistrada, setSessaoRegistrada] = useState<boolean>(false);
  const [passosConcluidosLocais, setPassosConcluidosLocais] = useState<Record<string, boolean>>({});

  if (!assuntoSelecionadoParaEstudo) return null;

  const item = assuntoSelecionadoParaEstudo;
  const disc = disciplinas.find(d => d.id === item.disciplinaId);
  const metaMin = concurso?.metaDiariaMinutos || 180;
  const meta = buildSmartDailyGoal(item, disc, metaMin);

  const togglePasso = (stepId: string) => {
    setPassosConcluidosLocais(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  const handleRegistrarBateriaQuestoes = (e: React.FormEvent) => {
    e.preventDefault();
    const hoje = new Date().toISOString().split('T')[0];

    adicionarSessaoEstudo({
      disciplinaId: item.disciplinaId,
      disciplinaNome: disc?.nome || 'Disciplina',
      itemId: item.id,
      data: hoje,
      duracaoMinutos: 45,
      questoesFeitas: Number(questoesFeitasLocal) || 0,
      questoesAcertos: Math.min(Number(questoesFeitasLocal) || 0, Number(acertosLocal) || 0),
      tipo: 'questoes',
      observacoes: `Bateria de fixação: ${item.titulo}`
    });

    setSessaoRegistrada(true);
    setTimeout(() => {
      setSessaoRegistrada(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div 
        className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detalhe-tarefa-titulo"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs text-blue-900 font-bold uppercase tracking-wider mb-0.5">
              <span>{disc?.nome || 'Disciplina'}</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-500 font-medium">Tarefa de Estudo em 7 Passos</span>
            </div>
            <h2 id="detalhe-tarefa-titulo" className="text-base font-extrabold text-slate-900">
              {item.titulo}
            </h2>
          </div>

          <button
            onClick={fecharDetalheTarefaEstudo}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Metadados e Justificativa do Motor Adaptativo */}
          <div className="p-4 bg-blue-50/60 border border-blue-200/80 rounded-xl space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-blue-950 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-800" />
                Score de Prioridade do Motor: {item.scorePriorizacao?.scoreTotal ?? 85}/100
              </span>
              <span className="font-semibold text-slate-600">
                Frequência Histórica na Banca: <strong className="text-slate-900">{item.frequenciaBancaObservada ?? 85}%</strong>
              </span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              {item.scorePriorizacao?.justificativaExplicavel || 'Item com alta incidência em provas anteriores e peso relevante no edital.'}
            </p>
            {item.recenciaProvasAnalisadas && (
              <div className="text-[11px] text-slate-500">
                Base amostral: {item.recenciaProvasAnalisadas}
              </div>
            )}
          </div>

          {/* Os 7 Passos Executáveis */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Roteiro de Fixação e Execução (7 Etapas)
            </h3>

            {meta.passos.map((passo) => {
              const concluido = !!passosConcluidosLocais[passo.id];

              return (
                <div
                  key={passo.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    concluido 
                      ? 'bg-slate-50/70 border-slate-200 opacity-60' 
                      : 'bg-white border-slate-200/90 shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold ${concluido ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                          {passo.titulo}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {passo.duracaoMinutos} min
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 leading-snug">
                        {passo.objetivo}
                      </p>

                      {passo.dispositivosLegais && passo.dispositivosLegais.length > 0 && (
                        <div className="pt-1.5 flex flex-wrap gap-1.5 items-center">
                          <span className="text-[10px] font-semibold text-slate-500">Artigos Relevantes:</span>
                          {passo.dispositivosLegais.map((ref, idx) => (
                            <span key={idx} className="font-mono text-[10px] bg-slate-100 text-slate-800 px-2 py-0.5 rounded border border-slate-200">
                              {ref}
                            </span>
                          ))}
                        </div>
                      )}

                      {passo.materialApoio && (
                        <div className="text-[11px] text-blue-900 font-medium pt-0.5">
                          Material: {passo.materialApoio}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePasso(passo.id)}
                      className={`p-1.5 rounded-lg border transition-colors flex-shrink-0 ${
                        concluido
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 text-slate-400 hover:text-emerald-700 hover:border-emerald-500'
                      }`}
                      title={concluido ? 'Marcar como pendente' : 'Marcar etapa como concluída'}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Registro Rápido da Bateria de Questões */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-blue-950" />
              Registrar Questões deste Assunto Agora
            </h4>
            
            <form onSubmit={handleRegistrarBateriaQuestoes} className="grid sm:grid-cols-3 gap-3 items-end">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Questões Feitas
                </label>
                <input
                  type="number"
                  min="1"
                  max="200"
                  value={questoesFeitasLocal}
                  onChange={(e) => setQuestoesFeitasLocal(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Acertos Confirmados
                </label>
                <input
                  type="number"
                  min="0"
                  max={questoesFeitasLocal}
                  value={acertosLocal}
                  onChange={(e) => setAcertosLocal(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-900"
                />
              </div>

              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-blue-950 text-white hover:bg-blue-900 rounded-lg transition-colors shadow-xs"
              >
                Salvar Bateria
              </button>
            </form>

            {sessaoRegistrada && (
              <div className="p-2.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs flex items-center gap-1.5 animate-fade-in">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Desempenho registrado e integrado às métricas do plano!</span>
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between flex-shrink-0">
          <button
            type="button"
            onClick={fecharDetalheTarefaEstudo}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg"
          >
            Fechar
          </button>

          <button
            type="button"
            onClick={() => {
              fecharDetalheTarefaEstudo();
              abrirModalEstudo(item.disciplinaId);
            }}
            className="px-5 py-2 text-xs font-bold bg-blue-950 text-white hover:bg-blue-900 rounded-lg transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            Iniciar Sessão com Cronômetro
          </button>
        </div>
      </div>
    </div>
  );
};
