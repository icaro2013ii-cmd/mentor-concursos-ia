import React, { useState, useMemo } from 'react';
import { 
  BarChart2, 
  Search, 
  Filter, 
  ExternalLink, 
  AlertCircle, 
  CheckCircle, 
  TrendingUp, 
  ShieldCheck, 
  BookOpen, 
  Layers, 
  FileText,
  Calendar,
  Award,
  ChevronDown,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DADOS_ESTATISTICA_BANCA_FGV } from '../../data/sampleEstatisticaBanca';
import { ItemEstatisticaAssunto } from '../../types';

export const AnaliseBancaView: React.FC = () => {
  const { concurso, disciplinas, assuntos, abrirMaterialEscalonado } = useApp();
  const [disciplinaFiltro, setDisciplinaFiltro] = useState<string>('todas');
  const [busca, setBusca] = useState<string>('');
  const [ordenacao, setOrdenacao] = useState<'questoes' | 'frequencia' | 'desempenho'>('questoes');
  const [abaSecundaria, setAbaSecundaria] = useState<'tabela' | 'provas' | 'evolucao'>('tabela');

  const dadosBanca = DADOS_ESTATISTICA_BANCA_FGV;

  // Filtra itens estatísticos
  const itensFiltrados = useMemo(() => {
    return dadosBanca.itensEstatisticos
      .filter(item => {
        const matchDisc = disciplinaFiltro === 'todas' || item.disciplinaId === disciplinaFiltro;
        const matchBusca = 
          item.itemTitulo.toLowerCase().includes(busca.toLowerCase()) ||
          item.disciplinaNome.toLowerCase().includes(busca.toLowerCase());
        return matchDisc && matchBusca;
      })
      .sort((a, b) => {
        if (ordenacao === 'questoes') return b.questoesAbsolutas - a.questoesAbsolutas;
        if (ordenacao === 'frequencia') return b.frequenciaPercentualDisciplina - a.frequenciaPercentualDisciplina;
        if (ordenacao === 'desempenho') {
          const scoreA = a.taxaAcertoAluno ?? -1;
          const scoreB = b.taxaAcertoAluno ?? -1;
          return scoreA - scoreB; // Menor acerto primeiro para achar gargalos
        }
        return 0;
      });
  }, [dadosBanca, disciplinaFiltro, busca, ordenacao]);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Banner & Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-900 border border-blue-200 flex items-center gap-1.5">
                <BarChart2 className="w-3.5 h-3.5 text-blue-700" />
                Módulo Estatístico Oficial
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-500 font-medium">FGV Concursos Fiscais e de Controle</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Análise Estatística da Banca Examinadora
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl">
              Mapeamento de 840 questões reais classificadas em 24 cadernos de prova oficiais (2021 a 2025). 
              Cruze a frequência da banca com o seu desempenho individual para direcionar sua preparação.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="text-right">
              <div className="text-xs text-slate-500">Grau de Confiança da Amostra</div>
              <div className="text-xl font-black text-emerald-700 flex items-center justify-end gap-1">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                {dadosBanca.grauConfiancaGeral}%
              </div>
            </div>
          </div>
        </div>

        {/* 4 Cards Resumo */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 font-medium">Banca Examinadora</span>
            <div className="text-base font-bold text-slate-900 mt-0.5 truncate">{dadosBanca.bancaNome}</div>
            <span className="text-[11px] text-slate-500">RFB, SEFAZ, TCU e Senado</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 font-medium">Provas Analisadas</span>
            <div className="text-xl font-bold text-blue-900 mt-0.5">{dadosBanca.provasAnalisadasQtd} provas</div>
            <span className="text-[11px] text-slate-500">{dadosBanca.periodoAbrangido}</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 font-medium">Questões Classificadas</span>
            <div className="text-xl font-bold text-indigo-900 mt-0.5">{dadosBanca.totalQuestoesClassificadas} itens</div>
            <span className="text-[11px] text-emerald-600 font-semibold">Gabaritos Oficiais Validados</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs text-slate-500 font-medium">Última Atualização da Base</span>
            <div className="text-base font-bold text-slate-900 mt-0.5">{dadosBanca.dataUltimaAtualizacaoAmostra}</div>
            <span className="text-[11px] text-slate-500">Cadernos pós-recurso</span>
          </div>
        </div>

        {/* Nota Metodológica e Limitações da Amostra */}
        <div className="mt-4 p-3.5 bg-amber-50/70 rounded-xl border border-amber-200 flex items-start gap-3 text-xs text-amber-950">
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-amber-900">Nota Metodológica e Limitações Amostrais: </span>
            <p className="leading-relaxed">
              {dadosBanca.limitacoesAmostra}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs de visualização */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-2">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setAbaSecundaria('tabela')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              abaSecundaria === 'tabela' 
                ? 'bg-white text-blue-950 shadow-xs' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Frequência por Assunto & Aluno
          </button>
          <button
            onClick={() => setAbaSecundaria('evolucao')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              abaSecundaria === 'evolucao' 
                ? 'bg-white text-blue-950 shadow-xs' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Evolução Histórica (2021-2025)
          </button>
          <button
            onClick={() => setAbaSecundaria('provas')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              abaSecundaria === 'provas' 
                ? 'bg-white text-blue-950 shadow-xs' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Catálogo de Provas Analisadas ({dadosBanca.provasCatalogo.length})
          </button>
        </div>

        {abaSecundaria === 'tabela' && (
          <div className="flex flex-wrap items-center gap-2">
            {/* Campo de Busca */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filtrar assunto..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 w-44 sm:w-56"
              />
            </div>

            {/* Filtro por disciplina */}
            <select
              value={disciplinaFiltro}
              onChange={(e) => setDisciplinaFiltro(e.target.value)}
              className="py-1.5 px-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="todas">Todas as Disciplinas</option>
              {disciplinas.map(d => (
                <option key={d.id} value={d.id}>{d.nome}</option>
              ))}
            </select>

            {/* Ordenação */}
            <select
              value={ordenacao}
              onChange={(e) => setOrdenacao(e.target.value as any)}
              className="py-1.5 px-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="questoes">Mais Cobrados na Banca</option>
              <option value="frequencia">% na Disciplina</option>
              <option value="desempenho">Menor Desempenho do Aluno</option>
            </select>
          </div>
        )}
      </div>

      {/* ===================== ABA 1: TABELA COMPARATIVA ===================== */}
      {abaSecundaria === 'tabela' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 text-slate-700 uppercase font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3.5">Assunto do Edital</th>
                  <th className="px-4 py-3.5 text-center">Questões na FGV</th>
                  <th className="px-4 py-3.5 text-center">% na Matéria</th>
                  <th className="px-4 py-3.5 text-center">% Prova Global</th>
                  <th className="px-4 py-3.5 text-center">Seu Acerto Real</th>
                  <th className="px-4 py-3.5 text-center">Diagnóstico do Aluno</th>
                  <th className="px-4 py-3.5 text-right">Ação de Estudo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {itensFiltrados.map(item => {
                  // Procura o assunto real no context para abrir material
                  const assuntoReal = assuntos.find(a => a.id === item.itemId) || {
                    id: item.itemId,
                    disciplinaId: item.disciplinaId,
                    titulo: item.itemTitulo,
                    nivel: 'assunto' as const,
                    status: 'nao_iniciado' as const,
                    prioridade: 'alta' as const,
                    questoesFeitas: 0,
                    questoesAcertos: 0,
                    referencias: []
                  };

                  const temAcerto = item.taxaAcertoAluno !== null;
                  const acerto = item.taxaAcertoAluno ?? 0;
                  const isLacuna = temAcerto && acerto < 75 && item.frequenciaPercentualDisciplina > 30;

                  return (
                    <tr key={item.itemId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="space-y-0.5">
                          <span className="text-[11px] font-semibold text-blue-700 uppercase">
                            {item.disciplinaNome}
                          </span>
                          <div className="font-bold text-slate-900 leading-snug">
                            {item.itemTitulo}
                          </div>
                          <div className="flex items-center gap-2 pt-0.5 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1 text-emerald-700 font-medium">
                              <CheckCircle className="w-3 h-3" />
                              Catalogado em Prova Oficial
                            </span>
                            <span>•</span>
                            <span>Confiança: {item.grauConfianca}%</span>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-center">
                        <span className="font-extrabold text-slate-900 text-sm">
                          {item.questoesAbsolutas}
                        </span>
                        <div className="text-[10px] text-slate-400">questões</div>
                      </td>

                      <td className="px-4 py-3.5 text-center">
                        <div className="inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200">
                          {item.frequenciaPercentualDisciplina.toFixed(1)}%
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-center">
                        <span className="text-slate-600 font-semibold">
                          {item.frequenciaPercentualProvaTotal.toFixed(1)}%
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-center">
                        {temAcerto ? (
                          <span className={`font-bold text-sm ${
                            acerto >= 85 ? 'text-emerald-700' :
                            acerto >= 70 ? 'text-amber-700' : 'text-rose-700'
                          }`}>
                            {acerto.toFixed(1)}%
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">
                            Não praticado
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-center">
                        {isLacuna ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                            <AlertCircle className="w-3 h-3 text-rose-600" />
                            Gargalo Crítico
                          </span>
                        ) : temAcerto && acerto >= 85 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <CheckCircle className="w-3 h-3 text-emerald-600" />
                            Zona Dominada
                          </span>
                        ) : (
                          <span className="text-slate-500 text-[11px]">
                            Prioridade Padrão
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        <button
                          onClick={() => abrirMaterialEscalonado(assuntoReal)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-900 text-white hover:bg-blue-950 transition-colors shadow-xs cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                          <span>Ver Material</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ===================== ABA 2: EVOLUÇÃO HISTÓRICA ===================== */}
      {abaSecundaria === 'evolucao' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-700" />
              Evolução Temporal da Cobrança da FGV (2021 — 2025)
            </h3>
            <p className="text-xs text-slate-600">
              Distribuição do volume de questões catalogadas e mutações da jurisprudência e doutrina ao longo dos anos.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
              {dadosBanca.evolucaoAnual.map(anoItem => (
                <div key={anoItem.ano} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-black text-blue-950">{anoItem.ano}</span>
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-100 text-blue-800">
                        {anoItem.questoes} itens
                      </span>
                    </div>
                    {/* Bar visualization */}
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden my-2">
                      <div 
                        className="bg-blue-700 h-full rounded-full"
                        style={{ width: `${(anoItem.questoes / 300) * 100}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed italic bg-white p-2.5 rounded-lg border border-slate-200/60">
                    {anoItem.focoDoutrinario}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================== ABA 3: CATÁLOGO DE PROVAS ===================== */}
      {abaSecundaria === 'provas' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-700" />
                Cadernos Oficiais Catalogados ({dadosBanca.provasCatalogo.length} certames)
              </h3>
              <p className="text-xs text-slate-600">
                Fontes primárias com gabaritos definitivos ratificados pela FGV Concursos.
              </p>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              100% Gabaritos Pós-Recurso
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            {dadosBanca.provasCatalogo.map(prova => (
              <div key={prova.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 transition-colors space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-bold text-blue-800 uppercase">
                      {prova.nomeConcurso} • {prova.ano}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900">{prova.cargo}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-100 text-blue-800 shrink-0">
                    {prova.questoesAnalisadas} questões
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
                  <span className="flex items-center gap-1 text-emerald-700 font-medium text-[11px]">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Gabarito definitivo confirmado
                  </span>
                  <a
                    href={prova.fonteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-900 font-semibold text-[11px]"
                  >
                    <span>Repositório FGV</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
