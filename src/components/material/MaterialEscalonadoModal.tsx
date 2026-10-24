import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  FileText, 
  Layers, 
  Scale, 
  ShieldCheck, 
  AlertTriangle, 
  Sparkles, 
  HelpCircle, 
  X, 
  BookMarked,
  ArrowRight,
  BookmarkCheck,
  ChevronRight,
  Info
} from 'lucide-react';
import { AssuntoItem, StatusCamadaMaterial } from '../../types';
import { MATERIAL_DIREITO_TRIBUTARIO, FONTES_VERIFICAVEIS_PADRAO } from '../../data/sampleMaterialEscalonado';

interface MaterialEscalonadoModalProps {
  item: AssuntoItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAtualizarStatusCamada: (itemId: string, camada: 'resumo' | 'aprofundamento', status: StatusCamadaMaterial) => void;
  onIniciarQuestoes?: (item: AssuntoItem) => void;
}

export const MaterialEscalonadoModal: React.FC<MaterialEscalonadoModalProps> = ({
  item,
  isOpen,
  onClose,
  onAtualizarStatusCamada,
  onIniciarQuestoes
}) => {
  const [camadaAtiva, setCamadaAtiva] = useState<'resumo' | 'aprofundamento'>('resumo');
  const [tabLegislacao, setTabLegislacao] = useState<'dispositivos' | 'fontes'>('dispositivos');

  if (!isOpen || !item) return null;

  // Usa material do próprio item ou fallback estruturado de Direito Tributário
  const material = item.materialEscalonado || MATERIAL_DIREITO_TRIBUTARIO;
  const fontesDetalhadas = item.fontesVerificadasDetalhadas || FONTES_VERIFICAVEIS_PADRAO;

  const statusResumo = material.resumoEstrategico.status;
  const statusAprofundamento = material.aprofundamento.status;

  const renderStatusBadge = (status: StatusCamadaMaterial) => {
    switch (status) {
      case 'concluido':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Concluído
          </span>
        );
      case 'em_leitura':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-300">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            Em leitura
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-300">
            Não iniciado
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col max-h-[92vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-start justify-between border-b border-slate-800">
          <div className="space-y-1 pr-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-blue-400 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Material Escalonado em Duas Camadas
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-300 font-medium">Banca FGV & Edital RFB</span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight leading-snug">
              {item.titulo}
            </h2>
            {item.textoOriginalEdital && (
              <p className="text-xs text-slate-400 line-clamp-1 italic">
                Edital: {item.textoOriginalEdital}
              </p>
            )}
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Fechar material"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Camadas Switcher Navigation */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCamadaAtiva('resumo')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                camadaAtiva === 'resumo'
                  ? 'bg-blue-900 text-white shadow-sm ring-2 ring-blue-700/50'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>1. Resumo Estratégico</span>
              <span className="text-xs opacity-80">({material.resumoEstrategico.tempoEstimadoMinutos} min)</span>
              {renderStatusBadge(statusResumo)}
            </button>

            <button
              onClick={() => setCamadaAtiva('aprofundamento')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                camadaAtiva === 'aprofundamento'
                  ? 'bg-blue-900 text-white shadow-sm ring-2 ring-blue-700/50'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <BookOpen className="w-4 h-4 text-sky-400" />
              <span>2. Aprofundamento Didático</span>
              <span className="text-xs opacity-80">({material.aprofundamento.tempoEstimadoMinutos} min)</span>
              {renderStatusBadge(statusAprofundamento)}
            </button>
          </div>

          {/* Quick status selector for currently active tier */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 font-medium hidden sm:inline">Status da camada atual:</span>
            <div className="inline-flex rounded-lg border border-slate-300 p-0.5 bg-white">
              <button
                onClick={() => onAtualizarStatusCamada(item.id, camadaAtiva, 'nao_iniciado')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  (camadaAtiva === 'resumo' ? statusResumo : statusAprofundamento) === 'nao_iniciado'
                    ? 'bg-slate-200 text-slate-800 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Pendente
              </button>
              <button
                onClick={() => onAtualizarStatusCamada(item.id, camadaAtiva, 'em_leitura')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  (camadaAtiva === 'resumo' ? statusResumo : statusAprofundamento) === 'em_leitura'
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Em Leitura
              </button>
              <button
                onClick={() => onAtualizarStatusCamada(item.id, camadaAtiva, 'concluido')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  (camadaAtiva === 'resumo' ? statusResumo : statusAprofundamento) === 'concluido'
                    ? 'bg-emerald-600 text-white font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Concluído
              </button>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1 text-slate-800">
          
          {/* AI Recommendation Banner */}
          {material.sugestaoAprofundamentoIA && (
            <div className="rounded-xl p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 flex items-start gap-3.5">
              <div className="p-2 bg-blue-600 text-white rounded-lg shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-blue-950">
                    Diagnóstico Inteligente do Mentor IA
                  </h4>
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-200/80 text-blue-900 uppercase">
                    Complexidade {material.sugestaoAprofundamentoIA.criterioComplexidade}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {material.sugestaoAprofundamentoIA.motivo}
                </p>
                {camadaAtiva === 'resumo' && material.sugestaoAprofundamentoIA.sugerido && (
                  <button
                    onClick={() => setCamadaAtiva('aprofundamento')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 mt-1 cursor-pointer"
                  >
                    Abrir Camada 2 de Aprofundamento agora
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ======================= CAMADA 1: RESUMO ESTRATÉGICO ======================= */}
          {camadaAtiva === 'resumo' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              
              {/* Visão Geral */}
              <section className="space-y-2">
                <div className="flex items-center gap-2">
                  <BookMarked className="w-4 h-4 text-blue-700" />
                  <h3 className="text-base font-bold text-slate-900">Visão Geral Estratégica</h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                  {material.resumoEstrategico.visaoGeral}
                </p>
              </section>

              {/* Conceitos Fundamentais */}
              <section className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <h3 className="text-base font-bold text-slate-900">Conceitos Fundamentais para a Prova</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {material.resumoEstrategico.conceitosFundamentais.map((conceito, idx) => (
                    <div 
                      key={idx} 
                      className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs hover:border-blue-300 transition-colors"
                    >
                      <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 text-xs font-bold flex items-center justify-center mb-2">
                        {idx + 1}
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {conceito}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Regras Essenciais */}
              <section className="space-y-3">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-indigo-700" />
                  <h3 className="text-base font-bold text-slate-900">Regras Essenciais e Limites Normativos</h3>
                </div>
                <div className="space-y-2">
                  {material.resumoEstrategico.regrasEssenciais.map((regra, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-indigo-50/50 border border-indigo-100 text-xs text-slate-800">
                      <BookmarkCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{regra}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Pontos de Atenção & Tópicos Mais Cobrados */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <section className="space-y-2 p-4 bg-amber-50/60 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />
                    <h3 className="text-sm font-bold text-amber-950">Pontos de Atenção Crítica</h3>
                  </div>
                  <ul className="space-y-2">
                    {material.resumoEstrategico.pontosAtencao.map((ponto, idx) => (
                      <li key={idx} className="text-xs text-amber-900 flex items-start gap-2">
                        <span className="font-bold text-amber-600">•</span>
                        <span>{ponto}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-2 p-4 bg-emerald-50/60 rounded-xl border border-emerald-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <h3 className="text-sm font-bold text-emerald-950">Tópicos Mais Cobrados pela Banca</h3>
                  </div>
                  <ul className="space-y-2">
                    {material.resumoEstrategico.topicosMaisCobrados.map((topico, idx) => (
                      <li key={idx} className="text-xs text-emerald-900 flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{topico}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

            </div>
          )}

          {/* ======================= CAMADA 2: APROFUNDAMENTO ======================= */}
          {camadaAtiva === 'aprofundamento' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              
              {/* Explicação Didática Completa */}
              <section className="space-y-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-800" />
                  <h3 className="text-base font-bold text-slate-900">Explicação Teórica e Didática Aprofundada</h3>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-800 leading-relaxed whitespace-pre-line font-sans">
                  {material.aprofundamento.explicacaoCompleta}
                </div>
              </section>

              {/* Casos Práticos */}
              <section className="space-y-3">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-sky-700" />
                  <h3 className="text-base font-bold text-slate-900">Exemplos Práticos e Resolução de Casos Concretos</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {material.aprofundamento.exemplosPraticos.map((ex, idx) => (
                    <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-md bg-sky-100 text-sky-800 text-xs font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                          {ex.titulo}
                        </h4>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-50 text-xs text-slate-700 border border-slate-100">
                        <span className="font-semibold text-slate-900">Situação fática: </span>
                        {ex.caso}
                      </div>
                      <div className="p-2.5 rounded-lg bg-emerald-50 text-xs text-emerald-900 border border-emerald-200">
                        <span className="font-semibold text-emerald-950">Resolução fundamentada: </span>
                        {ex.resolucao}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Exceções e Divergências */}
              <section className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-700" />
                  <h3 className="text-base font-bold text-slate-900">Exceções e Divergências Doutrinárias/Jurisprudenciais</h3>
                </div>
                <div className="space-y-2">
                  {material.aprofundamento.excecoesEDivergencias.map((exc, idx) => (
                    <div key={idx} className="p-3 bg-rose-50/60 rounded-lg border border-rose-200 text-xs text-rose-950 flex items-start gap-2.5">
                      <span className="font-bold text-rose-600 shrink-0">⚠️ Regra de Exceção:</span>
                      <span className="leading-relaxed">{exc}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Quadro Comparativo */}
              <section className="space-y-2">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-slate-700" />
                  <h3 className="text-base font-bold text-slate-900">Quadro Comparativo de Distinção Técnica</h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 uppercase font-semibold">
                      <tr>
                        <th className="px-4 py-2.5 border-b border-slate-200">Aspecto Jurídico</th>
                        <th className="px-4 py-2.5 border-b border-slate-200 bg-blue-50/50">Cenário A</th>
                        <th className="px-4 py-2.5 border-b border-slate-200 bg-slate-50">Cenário B</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {material.aprofundamento.quadroComparativo.map((quadro, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80">
                          <td className="px-4 py-3 font-semibold text-slate-900">{quadro.aspecto}</td>
                          <td className="px-4 py-3 text-slate-700 bg-blue-50/20">{quadro.cenarioA}</td>
                          <td className="px-4 py-3 text-slate-700">{quadro.cenarioB}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Pegadinhas da Banca */}
              <section className="space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-700" />
                  <h3 className="text-base font-bold text-slate-900">Pegadinhas Recorrentes da Banca FGV</h3>
                </div>
                <div className="space-y-3">
                  {material.aprofundamento.pegadinhasDaBanca.map((peg, idx) => (
                    <div key={idx} className="p-4 bg-purple-50/40 rounded-xl border border-purple-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-purple-900">
                          {peg.pegadinha}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-200 text-purple-900 uppercase">
                          Armadilha Clássica
                        </span>
                      </div>
                      <div className="text-xs text-slate-700">
                        <span className="font-semibold text-purple-950">Como a banca induz ao erro: </span>
                        {peg.comoBancaCobra}
                      </div>
                      <div className="p-2.5 bg-white rounded-lg border border-purple-200 text-xs text-emerald-800">
                        <span className="font-bold text-emerald-900">Como gabaritar: </span>
                        {peg.comoAcertar}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Jurisprudência Pertinente */}
              <section className="space-y-3">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-indigo-700" />
                  <h3 className="text-base font-bold text-slate-900">Jurisprudência Vinculante e Teses Aplicáveis (STF / STJ)</h3>
                </div>
                <div className="space-y-3">
                  {material.aprofundamento.jurisprudenciaPertinente.map((juris, idx) => (
                    <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-indigo-100 text-indigo-900">
                          {juris.tribunal} • {juris.tipo} nº {juris.numero}
                        </span>
                      </div>
                      <blockquote className="text-xs font-medium text-slate-800 italic border-l-3 border-indigo-600 pl-3 py-0.5 bg-slate-50 rounded-r">
                        "{juris.enunciado}"
                      </blockquote>
                      <p className="text-xs text-slate-600">
                        <span className="font-semibold text-slate-800">Incidência na FGV: </span>
                        {juris.impactoNaBanca}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

            </div>
          )}

          {/* ======================= SEÇÃO B: FONTES VERIFICÁVEIS & LEGISLAÇÃO OFICIAL ======================= */}
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">
                  Fontes Verificáveis e Legislação Oficial
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  Rigor Legal Verificado
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs">
                <button
                  onClick={() => setTabLegislacao('dispositivos')}
                  className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                    tabLegislacao === 'dispositivos' 
                      ? 'bg-slate-800 text-white' 
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Dispositivos Aplicáveis
                </button>
                <button
                  onClick={() => setTabLegislacao('fontes')}
                  className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                    tabLegislacao === 'fontes' 
                      ? 'bg-slate-800 text-white' 
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Repositórios e Links Oficiais
                </button>
              </div>
            </div>

            {tabLegislacao === 'dispositivos' ? (
              <div className="space-y-3">
                {material.aprofundamento.legislacaoAplicavelDetalhada.map((leg, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{leg.dispositivo}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800 uppercase">
                          {leg.statusVigencia}
                        </span>
                      </div>
                      <span className="text-slate-400 text-[11px]">
                        Ref: {leg.dataReferencia} • Consulta: {leg.dataConsulta}
                      </span>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-slate-200 font-mono text-[11px] text-slate-800 leading-relaxed">
                      {leg.redacaoVigente}
                    </div>
                    <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
                      <span>Fonte Oficial: {leg.fonteOficialNome}</span>
                      <a 
                        href={leg.fonteOficialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-blue-700 hover:underline font-medium"
                      >
                        Acessar Portal da Legislação
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {fontesDetalhadas.map(fonte => (
                  <div key={fonte.id} className="p-3.5 bg-white rounded-xl border border-slate-200 space-y-2 text-xs shadow-xs">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-slate-900 leading-snug">{fonte.titulo}</h4>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 shrink-0">
                        {fonte.grauCerteza}
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px]">
                      <span className="font-semibold text-slate-800">Órgão / Instituição:</span> {fonte.instituicao}
                    </p>
                    <p className="text-slate-600 text-[11px]">
                      <span className="font-semibold text-slate-800">Publicação:</span> {fonte.dataPublicacao} • <span className="font-semibold text-slate-800">Consulta:</span> {fonte.dataConsulta}
                    </p>
                    <p className="text-slate-500 text-[11px] italic bg-slate-50 p-2 rounded">
                      {fonte.notaRigor}
                    </p>
                    <a
                      href={fonte.enderecoFonte}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-900 font-semibold text-xs pt-1"
                    >
                      <span>Abrir texto consolidado</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Modal Footer Controls */}
        <div className="bg-slate-100 border-t border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Info className="w-4 h-4 text-slate-500 shrink-0" />
            <span>O status de cada camada é salvo individualmente no seu plano de estudos.</span>
          </div>

          <div className="flex items-center gap-2">
            {onIniciarQuestoes && (
              <button
                onClick={() => onIniciarQuestoes(item)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Praticar Questões Deste Tema
              </button>
            )}

            <button
              onClick={() => {
                onAtualizarStatusCamada(item.id, camadaAtiva, 'concluido');
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-900 text-white hover:bg-blue-950 transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Marcar Camada como Concluída
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
