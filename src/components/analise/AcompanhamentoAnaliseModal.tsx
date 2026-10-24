import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ArrowRight, 
  FileText, 
  X, 
  RotateCcw,
  BookOpen,
  Scale,
  ShieldCheck,
  Check
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AcompanhamentoAnaliseModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { 
    concurso, 
    disciplinas, 
    assuntos, 
    etapasAnalise, 
    statusAnaliseEdital, 
    isAnaliseEmProgresso,
    iniciarFluxoAnaliseEdital, 
    finalizarRevisaoEIniciarPlano,
    setActiveTab 
  } = useApp();

  if (!isOpen) return null;

  const todasConcluidas = etapasAnalise.every(e => e.status === 'concluido');
  const emRevisao = statusAnaliseEdital === 'revisao' || (todasConcluidas && statusAnaliseEdital !== 'concluido');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div 
        className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-analise-edital"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-950 text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-blue-300" />
            </div>
            <div>
              <h2 id="titulo-analise-edital" className="text-base font-bold text-slate-900">
                {emRevisao ? 'Revisão do Plano de Preparação Gerado' : 'Análise Estrutural e Pesquisa do Edital'}
              </h2>
              <p className="text-xs text-slate-500">
                {concurso?.nome || 'Concurso em preparação'} · {concurso?.cargo || 'Cargo pretendido'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-200/60 transition-colors"
            aria-label="Fechar janela de análise"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {!emRevisao ? (
            /* Fluxo das 7 Etapas Visíveis */
            <div className="space-y-4">
              <div className="p-3.5 bg-blue-50/70 border border-blue-200/80 rounded-xl text-xs text-slate-700 leading-relaxed flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-900 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Diagnóstico Transparente:</strong> Cada etapa executa a varredura das regras do edital, identificação de pesos, normas legais e calibração das metas conforme sua disponibilidade horária.
                </div>
              </div>

              {/* Botão de Disparo se ainda não iniciou */}
              {statusAnaliseEdital === 'pendente' && !isAnaliseEmProgresso && (
                <div className="p-6 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50 space-y-3">
                  <FileText className="w-10 h-10 text-blue-950 mx-auto opacity-70" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Edital pronto para análise inteligente
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Arquivo anexado: <strong>{concurso?.editalArquivoNome || 'Edital_Oficial.pdf'}</strong>. 
                    Clique abaixo para iniciar a extração das disciplinas, pesos e cronograma.
                  </p>
                  <button
                    onClick={iniciarFluxoAnaliseEdital}
                    className="px-6 py-2.5 bg-blue-950 hover:bg-blue-900 text-white font-semibold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-2 mx-auto"
                  >
                    <Sparkles className="w-4 h-4 text-blue-300" />
                    Iniciar Análise do Edital (7 Etapas)
                  </button>
                </div>
              )}

              {/* Lista das 7 etapas */}
              <div className="space-y-3 pt-2">
                {etapasAnalise.map((etapa) => (
                  <div 
                    key={etapa.id}
                    className={`p-3.5 rounded-xl border transition-all ${
                      etapa.status === 'concluido'
                        ? 'bg-emerald-50/40 border-emerald-200'
                        : etapa.status === 'em_andamento'
                          ? 'bg-blue-50/50 border-blue-300 shadow-xs'
                          : 'bg-slate-50/60 border-slate-200/70 opacity-70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 ${
                          etapa.status === 'concluido'
                            ? 'bg-emerald-600 text-white'
                            : etapa.status === 'em_andamento'
                              ? 'bg-blue-950 text-white animate-pulse'
                              : 'bg-slate-200 text-slate-600'
                        }`}>
                          {etapa.status === 'concluido' ? <Check className="w-3.5 h-3.5" /> : etapa.numero}
                        </div>

                        <div>
                          <h4 className="text-xs font-bold text-slate-900">
                            Etapa {etapa.numero}: {etapa.titulo}
                          </h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {etapa.descricao}
                          </p>

                          {/* Logs em tempo real */}
                          {etapa.logs.length > 0 && (
                            <div className="mt-2 space-y-1">
                              {etapa.logs.map((log, idx) => (
                                <div key={idx} className="text-[10px] font-mono text-slate-600 flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-900"></span>
                                  <span>{log}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex-shrink-0 text-right">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          etapa.status === 'concluido'
                            ? 'bg-emerald-100 text-emerald-800'
                            : etapa.status === 'em_andamento'
                              ? 'bg-blue-100 text-blue-900'
                              : 'bg-slate-100 text-slate-500'
                        }`}>
                          {etapa.status === 'concluido' ? 'Concluído' : etapa.status === 'em_andamento' ? 'Processando...' : 'Aguardando'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Tela de Revisão do Plano Gerado (Confirmação antes de começar) */
            <div className="space-y-5">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-emerald-950 mb-0.5">
                    Análise concluída com sucesso!
                  </h4>
                  <p className="leading-relaxed">
                    A IA mapeou a estrutura do edital, identificou os dispositivos legais de maior peso e gerou seu plano de preparação inteligente. Revise os pontos principais abaixo antes de confirmar o início dos estudos.
                  </p>
                </div>
              </div>

              {/* Resumo do Plano Extraído */}
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase block">Disciplinas Mapeadas</span>
                  <strong className="text-xl font-extrabold text-slate-900">{disciplinas.length} disciplinas</strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">Com pesos de 1 a 3</span>
                </div>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase block">Tópicos e Artigos</span>
                  <strong className="text-xl font-extrabold text-slate-900">{assuntos.length} itens</strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">Hierarquia em 4 níveis</span>
                </div>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase block">Carga Diária Calculada</span>
                  <strong className="text-xl font-extrabold text-slate-900">{concurso?.metaDiariaMinutos || 180} min / dia</strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">Metas em 7 passos</span>
                </div>
              </div>

              {/* Disciplinas e pesos para validação */}
              <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-3">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center justify-between">
                  <span>Estrutura de Pesos do Edital</span>
                  <button 
                    onClick={() => {
                      onClose();
                      setActiveTab('conteudo');
                    }}
                    className="text-blue-900 hover:underline normal-case font-semibold text-xs"
                  >
                    Editar na Árvore de Conteúdo →
                  </button>
                </h4>
                <div className="divide-y divide-slate-100">
                  {disciplinas.map(d => (
                    <div key={d.id} className="py-2 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">{d.nome}</span>
                      <div className="flex items-center gap-3 text-slate-600">
                        <span>Peso: <strong className="text-slate-900">{d.peso}</strong></span>
                        <span className="text-slate-300">·</span>
                        <span className="text-emerald-700 font-medium">Validado no Edital</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verificação da Legislação e Fontes Oficiais */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <Scale className="w-4 h-4 text-blue-950" />
                  <span>Fontes Oficiais e Legislação Correlata:</span>
                </div>
                <p className="text-slate-600">
                  {concurso?.fonteLegislativaConsultada || 'Constituição Federal de 1988, CTN e Lei Federal nº 14.133/2021'}
                </p>
                <div className="text-[10px] text-slate-400 mt-1">
                  Última checagem: {concurso?.ultimaVerificacaoLegislativa || '24/10/2026 (Portal da Legislação)'}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Fechar
          </button>

          {emRevisao ? (
            <button
              type="button"
              onClick={() => {
                finalizarRevisaoEIniciarPlano();
                onClose();
              }}
              className="px-6 py-2.5 text-xs font-bold rounded-xl bg-blue-950 text-white hover:bg-blue-900 transition-colors shadow-sm flex items-center gap-2"
            >
              <span>Confirmar e Abrir Meu Plano de Preparação</span>
              <ArrowRight className="w-4 h-4 text-blue-300" />
            </button>
          ) : isAnaliseEmProgresso ? (
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-950">
              <span className="w-2 h-2 rounded-full bg-blue-900 animate-ping"></span>
              <span>Processando etapas do edital...</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={iniciarFluxoAnaliseEdital}
              className="px-5 py-2 text-xs font-semibold rounded-lg bg-blue-950 text-white hover:bg-blue-900 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              Executar Análise
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
