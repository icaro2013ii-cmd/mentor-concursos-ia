import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AssuntoItem, NivelItem, PrioridadeEstudo, StatusEstudo } from '../../types';
import { 
  FolderTree, 
  ChevronRight, 
  ChevronDown, 
  Sparkles, 
  Plus, 
  Check, 
  X, 
  Edit3, 
  BookOpen, 
  Calendar, 
  Search, 
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileCheck2,
  HelpCircle
} from 'lucide-react';

export const ConteudoProgramaticoView: React.FC = () => {
  const { 
    concurso, 
    disciplinas, 
    assuntos, 
    atualizarStatusAssunto, 
    atualizarPrioridadeAssunto, 
    atualizarProximaRevisao,
    adicionarAssuntoItem,
    aceitarSugestaoIA,
    rejeitarSugestaoIA,
    editarSugestaoIA,
    abrirModalEstudo,
    abrirDetalheTarefaEstudo,
    abrirMaterialEscalonado,
    setActiveTab
  } = useApp();

  const [activeTabMode, setActiveTabMode] = useState<'arvore' | 'sugestoes_ia'>('arvore');
  const [disciplinaFiltro, setDisciplinaFiltro] = useState<string>('todas');
  const [busca, setBusca] = useState<string>('');
  
  // Controle de expansão de nós na árvore
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({});

  // Modal para adicionar novo item manual
  const [isNovoItemModalAberto, setIsNovoItemModalAberto] = useState(false);
  const [novoItemDisciplina, setNovoItemDisciplina] = useState('');
  const [novoItemNivel, setNovoItemNivel] = useState<NivelItem>('assunto');
  const [novoItemParentId, setNovoItemParentId] = useState('');
  const [novoItemTitulo, setNovoItemTitulo] = useState('');
  const [novoItemDescricao, setNovoItemDescricao] = useState('');
  const [novoItemPrioridade, setNovoItemPrioridade] = useState<PrioridadeEstudo>('alta');
  const [novoItemReferencias, setNovoItemReferencias] = useState('');

  // Modal para editar sugestão da IA
  const [editandoSugestao, setEditandoSugestao] = useState<AssuntoItem | null>(null);
  const [edicaoTitulo, setEdicaoTitulo] = useState('');
  const [edicaoJustificativa, setEdicaoJustificativa] = useState('');

  const toggleNode = (nodeId: string) => {
    setExpandedNodes(prev => ({
      ...prev,
      [nodeId]: !prev[nodeId]
    }));
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    assuntos.forEach(a => { all[a.id] = true; });
    disciplinas.forEach(d => { all[d.id] = true; });
    setExpandedNodes(all);
  };

  const collapseAll = () => {
    setExpandedNodes({});
  };

  const handleSalvarNovoItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoItemTitulo.trim()) return;

    const discId = novoItemDisciplina || (disciplinas[0]?.id || '');
    if (!discId) return;

    adicionarAssuntoItem({
      disciplinaId: discId,
      parentId: novoItemParentId || undefined,
      nivel: novoItemNivel,
      titulo: novoItemTitulo.trim(),
      descricao: novoItemDescricao.trim() || undefined,
      status: 'nao_iniciado',
      prioridade: novoItemPrioridade,
      questoesFeitas: 0,
      questoesAcertos: 0,
      referencias: novoItemReferencias ? novoItemReferencias.split(',').map(r => r.trim()).filter(Boolean) : []
    });

    setIsNovoItemModalAberto(false);
    setNovoItemTitulo('');
    setNovoItemDescricao('');
    setNovoItemReferencias('');
  };

  const handleAbrirEdicaoSugestao = (sugestao: AssuntoItem) => {
    setEditandoSugestao(sugestao);
    setEdicaoTitulo(sugestao.titulo);
    setEdicaoJustificativa(sugestao.justificativaIA || '');
  };

  const handleSalvarEdicaoSugestao = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editandoSugestao) return;
    editarSugestaoIA(editandoSugestao.id, edicaoTitulo, edicaoJustificativa);
    setEditandoSugestao(null);
  };

  // Separação de itens oficiais vs sugestões de IA
  const itensOficiais = assuntos.filter(a => !a.isSugestaoIA || a.statusSugestao === 'aceita');
  const sugestoesPendentes = assuntos.filter(a => a.isSugestaoIA && (!a.statusSugestao || a.statusSugestao === 'pendente'));

  // Se não houver concurso
  if (!concurso) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center bg-white rounded-2xl border border-slate-200">
        <FolderTree className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-slate-900 mb-1">Nenhum concurso configurado</h2>
        <p className="text-sm text-slate-500 mb-6">
          Configure as disciplinas e dados do concurso primeiro para navegar e gerenciar o conteúdo programático.
        </p>
        <button
          onClick={() => setActiveTab('concurso')}
          className="px-5 py-2.5 bg-blue-950 text-white rounded-xl text-sm font-semibold hover:bg-blue-900 transition-colors"
        >
          Ir para Meu Concurso
        </button>
      </div>
    );
  }

  // Filtragem de itens por disciplina e busca
  const itensFiltrados = itensOficiais.filter(item => {
    if (disciplinaFiltro !== 'todas' && item.disciplinaId !== disciplinaFiltro) return false;
    if (busca.trim()) {
      const termo = busca.toLowerCase();
      const matchTitulo = item.titulo.toLowerCase().includes(termo);
      const matchRef = item.referencias.some(r => r.toLowerCase().includes(termo));
      return matchTitulo || matchRef;
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-900 mb-1">
              Estrutura Hierárquica do Edital
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Conteúdo Programático
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Árvore de tópicos: Concurso → Disciplina → Assunto → Subassunto → Dispositivos Legais
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setNovoItemDisciplina(disciplinas[0]?.id || '');
                setIsNovoItemModalAberto(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-blue-950 text-white font-semibold text-xs sm:text-sm hover:bg-blue-900 transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-blue-300" />
              Adicionar Tópico
            </button>
          </div>
        </div>

        {/* Tab switcher: Árvore vs Sugestões da IA */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-100">
          <button
            onClick={() => setActiveTabMode('arvore')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 ${
              activeTabMode === 'arvore'
                ? 'bg-blue-950 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <FolderTree className="w-4 h-4" />
            <span>Árvore de Conteúdo ({itensOficiais.length})</span>
          </button>

          <button
            onClick={() => setActiveTabMode('sugestoes_ia')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 relative ${
              activeTabMode === 'sugestoes_ia'
                ? 'bg-blue-950 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Sugestões da IA</span>
            {sugestoesPendentes.length > 0 && (
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                activeTabMode === 'sugestoes_ia' ? 'bg-amber-400 text-blue-950' : 'bg-amber-100 text-amber-900'
              }`}>
                {sugestoesPendentes.length} pendentes
              </span>
            )}
          </button>
        </div>
      </div>

      {activeTabMode === 'arvore' ? (
        <div className="space-y-4">
          
          {/* Barra de Filtros e Busca */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={disciplinaFiltro}
                onChange={(e) => setDisciplinaFiltro(e.target.value)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-900"
              >
                <option value="todas">Todas as disciplinas ({disciplinas.length})</option>
                {disciplinas.map(d => (
                  <option key={d.id} value={d.id}>{d.nome}</option>
                ))}
              </select>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Buscar assunto, artigo ou lei..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-900"
              />
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={expandAll}
                className="text-xs text-slate-600 hover:text-slate-900 font-medium px-2 py-1"
              >
                Expandir tudo
              </button>
              <span className="text-slate-300">|</span>
              <button
                onClick={collapseAll}
                className="text-xs text-slate-600 hover:text-slate-900 font-medium px-2 py-1"
              >
                Recolher
              </button>
            </div>
          </div>

          {/* Árvore Hierárquica */}
          {disciplinas.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
              Nenhuma disciplina cadastrada para exibir a árvore. Cadastre disciplinas em <strong>Meu Concurso</strong>.
            </div>
          ) : (
            <div className="space-y-4">
              {disciplinas
                .filter(d => disciplinaFiltro === 'todas' || d.id === disciplinaFiltro)
                .map(disc => {
                  const itensDaDisc = itensFiltrados.filter(i => i.disciplinaId === disc.id);
                  const isExpandedDisc = expandedNodes[disc.id] !== false; // padrão expandido

                  // Raiz: Assuntos principais (sem parentId ou cujo parentId não existe nesta disciplina)
                  const assuntosPrincipais = itensDaDisc.filter(i => !i.parentId || i.nivel === 'assunto');

                  return (
                    <div key={disc.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                      {/* Nível 1: Concurso -> Disciplina */}
                      <div 
                        onClick={() => toggleNode(disc.id)}
                        className="p-4 bg-slate-50/80 hover:bg-slate-100/80 cursor-pointer flex items-center justify-between transition-colors border-b border-slate-200"
                      >
                        <div className="flex items-center gap-3">
                          <button className="text-slate-500 p-0.5">
                            {isExpandedDisc ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                          </button>
                          <BookOpen className="w-4 h-4 text-blue-900" />
                          <div>
                            <span className="text-sm font-bold text-slate-900">{disc.nome}</span>
                            <span className="text-xs text-slate-500 ml-2 font-medium">Peso {disc.peso}</span>
                          </div>
                        </div>

                        <div className="text-xs text-slate-500 font-medium">
                          {itensDaDisc.length} {itensDaDisc.length === 1 ? 'item mapeado' : 'itens mapeados'}
                        </div>
                      </div>

                      {/* Itens da Disciplina */}
                      {isExpandedDisc && (
                        <div className="p-3 sm:p-4 space-y-2">
                          {assuntosPrincipais.length === 0 ? (
                            <div className="py-4 text-center text-xs text-slate-400">
                              Nenhum assunto cadastrado nesta disciplina. Clique em <strong>Adicionar Tópico</strong> acima.
                            </div>
                          ) : (
                            assuntosPrincipais.map(assunto => (
                              <RenderItemTree
                                key={assunto.id}
                                item={assunto}
                                todosItens={itensDaDisc}
                                expandedNodes={expandedNodes}
                                toggleNode={toggleNode}
                                onStatusChange={atualizarStatusAssunto}
                                onPrioridadeChange={atualizarPrioridadeAssunto}
                                onProximaRevisaoChange={atualizarProximaRevisao}
                                onRegistrarEstudo={abrirModalEstudo}
                                onAbrirDetalhe={abrirDetalheTarefaEstudo}
                                onAbrirMaterial={abrirMaterialEscalonado}
                              />
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          )}

        </div>
      ) : (
        /* Seção de Sugestões da IA */
        <div className="space-y-4">
          <div className="bg-blue-50/60 border border-blue-200/80 rounded-2xl p-5 text-xs text-slate-700 leading-relaxed">
            <div className="flex items-center gap-2 font-bold text-blue-950 text-sm mb-1">
              <Sparkles className="w-4 h-4 text-blue-700" />
              Sugestões Inteligentes Baseadas no Edital e Histórico das Bancas
            </div>
            <p>
              A IA mapeia o edital em PDF e as provas anteriores da banca examinadora ({concurso.banca || 'cadastrada'}), identificando tópicos recorrentes, artigos de lei essenciais e jurisprudências pacificadas. 
              Você tem total controle: <strong>aceite</strong>, <strong>edite</strong> ou <strong>rejeite</strong> qualquer recomendação.
            </p>
          </div>

          {sugestoesPendentes.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">Todas as sugestões foram processadas!</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Não há sugestões pendentes no momento. Ao carregar novos editais ou atualizar o concurso, novas sugestões serão listadas aqui.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {sugestoesPendentes.map(sug => {
                const disc = disciplinas.find(d => d.id === sug.disciplinaId);
                return (
                  <div 
                    key={sug.id}
                    className="bg-white rounded-2xl border border-blue-200 p-5 shadow-xs space-y-3 relative overflow-hidden"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold text-blue-950">{disc?.nome || 'Disciplina'}</span>
                          <span className="text-slate-300">·</span>
                          <span className="font-semibold text-indigo-700 uppercase tracking-wider text-[10px]">
                            {sug.nivel === 'artigo_legal' ? 'Dispositivo Legal' : sug.nivel === 'subassunto' ? 'Subassunto' : 'Assunto do Edital'}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-slate-900 mt-1">
                          {sug.titulo}
                        </h3>
                        {sug.descricao && (
                          <p className="text-xs text-slate-600 mt-1">{sug.descricao}</p>
                        )}
                      </div>

                      {/* Ações: Aceitar / Editar / Rejeitar */}
                      <div className="flex items-center gap-2 flex-shrink-0 self-end sm:self-start">
                        <button
                          onClick={() => aceitarSugestaoIA(sug.id)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 transition-colors flex items-center gap-1 shadow-xs"
                          title="Incorporar este item à árvore oficial do conteúdo"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Aceitar
                        </button>
                        <button
                          onClick={() => handleAbrirEdicaoSugestao(sug)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center gap-1"
                          title="Ajustar o nome ou justificativa antes de aceitar"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Editar
                        </button>
                        <button
                          onClick={() => rejeitarSugestaoIA(sug.id)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-rose-700 font-semibold text-xs transition-colors flex items-center gap-1"
                          title="Descartar esta sugestão"
                        >
                          <X className="w-3.5 h-3.5" />
                          Rejeitar
                        </button>
                      </div>
                    </div>

                    {/* Justificativa da IA e Fontes */}
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
                      <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-blue-800" />
                        <span>Justificativa da recomendação:</span>
                      </div>
                      <p className="text-slate-600">{sug.justificativaIA}</p>
                      {sug.referencias.length > 0 && (
                        <div className="pt-1 flex flex-wrap gap-1.5 items-center">
                          <span className="text-[11px] font-medium text-slate-500">Fontes Oficiais:</span>
                          {sug.referencias.map((ref, idx) => (
                            <span key={idx} className="font-mono text-[11px] text-blue-950 bg-white px-2 py-0.5 rounded border border-slate-200">
                              {ref}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Modal Adicionar Novo Tópico Manual */}
      {isNovoItemModalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Adicionar Tópico ao Conteúdo Programático
              </h3>
              <button
                onClick={() => setIsNovoItemModalAberto(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSalvarNovoItem} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Disciplina Vinculada
                </label>
                <select
                  value={novoItemDisciplina}
                  onChange={(e) => setNovoItemDisciplina(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                >
                  {disciplinas.map(d => (
                    <option key={d.id} value={d.id}>{d.nome}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nível Hierárquico
                  </label>
                  <select
                    value={novoItemNivel}
                    onChange={(e) => setNovoItemNivel(e.target.value as NivelItem)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                  >
                    <option value="assunto">Assunto</option>
                    <option value="subassunto">Subassunto</option>
                    <option value="artigo_legal">Artigo ou Dispositivo Legal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Prioridade
                  </label>
                  <select
                    value={novoItemPrioridade}
                    onChange={(e) => setNovoItemPrioridade(e.target.value as PrioridadeEstudo)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
                  >
                    <option value="alta">Alta</option>
                    <option value="media">Média</option>
                    <option value="baixa">Baixa</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Título do Tópico / Artigo <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Ex: Art. 37, § 4º da CF/88 — Atos de Improbidade"
                  value={novoItemTitulo}
                  onChange={(e) => setNovoItemTitulo(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Referências e Fontes Oficiais (separar por vírgula)
                </label>
                <input
                  type="text"
                  placeholder="Ex: CF/88 Art. 37, Lei 8.429/92, STF Tema 1.199"
                  value={novoItemReferencias}
                  onChange={(e) => setNovoItemReferencias(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsNovoItemModalAberto(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold bg-blue-950 text-white hover:bg-blue-900 rounded-lg"
                >
                  Salvar Tópico
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Editar Sugestão IA */}
      {editandoSugestao && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Ajustar Sugestão da IA
              </h3>
              <button
                onClick={() => setEditandoSugestao(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSalvarEdicaoSugestao} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Título do Item
                </label>
                <input
                  type="text"
                  value={edicaoTitulo}
                  onChange={(e) => setEdicaoTitulo(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Justificativa / Observação
                </label>
                <textarea
                  rows={3}
                  value={edicaoJustificativa}
                  onChange={(e) => setEdicaoJustificativa(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setEditandoSugestao(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg"
                >
                  Salvar e Aceitar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

// Componente recursivo para renderizar a árvore: Assunto -> Subassunto -> Artigos
interface RenderItemTreeProps {
  item: AssuntoItem;
  todosItens: AssuntoItem[];
  expandedNodes: Record<string, boolean>;
  toggleNode: (id: string) => void;
  onStatusChange: (id: string, status: StatusEstudo) => void;
  onPrioridadeChange: (id: string, prioridade: PrioridadeEstudo) => void;
  onProximaRevisaoChange: (id: string, dataIso: string) => void;
  onRegistrarEstudo: (disciplinaId?: string) => void;
  onAbrirDetalhe: (item: AssuntoItem) => void;
  onAbrirMaterial: (item: AssuntoItem) => void;
}

const RenderItemTree: React.FC<RenderItemTreeProps> = ({
  item,
  todosItens,
  expandedNodes,
  toggleNode,
  onStatusChange,
  onPrioridadeChange,
  onProximaRevisaoChange,
  onRegistrarEstudo,
  onAbrirDetalhe,
  onAbrirMaterial
}) => {
  const filhos = todosItens.filter(i => i.parentId === item.id);
  const temFilhos = filhos.length > 0;
  const isExpanded = expandedNodes[item.id] !== false; // padrão expandido

  const statusColors: Record<StatusEstudo, { label: string; class: string }> = {
    nao_iniciado: { label: 'Não iniciado', class: 'text-slate-500 bg-slate-100' },
    em_andamento: { label: 'Em andamento', class: 'text-blue-900 bg-blue-50 border border-blue-200' },
    concluido: { label: 'Concluído', class: 'text-emerald-800 bg-emerald-50 border border-emerald-200' },
    em_revisao: { label: 'Em revisão', class: 'text-amber-800 bg-amber-50 border border-amber-200' }
  };

  const taxaAcerto = item.questoesFeitas > 0 
    ? Math.round((item.questoesAcertos / item.questoesFeitas) * 100) 
    : null;

  return (
    <div className="space-y-1.5">
      <div className={`p-3 rounded-xl border transition-all ${
        item.nivel === 'assunto' 
          ? 'bg-white border-slate-200' 
          : item.nivel === 'subassunto' 
            ? 'bg-slate-50/70 border-slate-200/80 ml-4 sm:ml-6' 
            : 'bg-white/90 border-slate-200/60 ml-8 sm:ml-12'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          
          <div className="flex items-start gap-2.5 flex-1 min-w-0">
            {temFilhos ? (
              <button 
                onClick={() => toggleNode(item.id)}
                className="text-slate-400 hover:text-slate-700 p-0.5 mt-0.5 flex-shrink-0"
              >
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            ) : (
              <div className="w-4 flex-shrink-0 text-center text-slate-300 font-mono text-xs mt-0.5">
                {item.nivel === 'artigo_legal' ? '§' : '•'}
              </div>
            )}

            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className={`text-xs font-bold uppercase tracking-wider ${
                  item.nivel === 'artigo_legal' ? 'text-indigo-900' : 'text-slate-900'
                }`}>
                  {item.titulo}
                </span>

                {/* Prioridade badge limpo */}
                <span className={`text-[10px] font-semibold uppercase ${
                  item.prioridade === 'alta' ? 'text-rose-700' : item.prioridade === 'media' ? 'text-amber-700' : 'text-slate-500'
                }`}>
                  · Prioridade {item.prioridade}
                </span>
              </div>

              {item.descricao && (
                <p className="text-xs text-slate-500 leading-snug">{item.descricao}</p>
              )}

              {/* Referências e Fontes Oficiais */}
              {item.referencias && item.referencias.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {item.referencias.map((ref, idx) => (
                    <span 
                      key={idx}
                      className="text-[11px] font-mono text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200"
                    >
                      {ref}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Status de Estudo, Desempenho e Próxima Revisão */}
          <div className="flex flex-wrap items-center gap-2 self-end sm:self-center flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 w-full sm:w-auto justify-between sm:justify-end">
            
            {/* Desempenho em questões se houver */}
            {taxaAcerto !== null && (
              <div className="text-xs text-slate-600 font-medium">
                <span className={`font-bold ${taxaAcerto >= 80 ? 'text-emerald-700' : taxaAcerto >= 65 ? 'text-blue-900' : 'text-rose-600'}`}>
                  {taxaAcerto}%
                </span>
                <span className="text-[10px] text-slate-400 ml-1">({item.questoesAcertos}/{item.questoesFeitas})</span>
              </div>
            )}

            {/* Próxima Revisão */}
            {item.proximaRevisao && (
              <div className="text-[11px] text-slate-500 flex items-center gap-1" title="Data da próxima revisão espaçada">
                <Calendar className="w-3 h-3 text-slate-400" />
                <span>Rev: {item.proximaRevisao.split('T')[0]}</span>
              </div>
            )}

            {/* Botão Ver Material Escalonado (2 Camadas) */}
            <button
              onClick={() => onAbrirMaterial(item)}
              className="text-[11px] font-semibold text-blue-900 bg-white hover:bg-blue-50 border border-slate-200 px-2 py-1 rounded-lg transition-colors flex items-center gap-1 cursor-pointer shadow-2xs"
              title="Abrir Material Escalonado (Resumo Estratégico e Aprofundamento)"
            >
              <BookOpen className="w-3 h-3 text-amber-500" />
              <span>Material</span>
            </button>

            {/* Botão Ver Roteiro da Tarefa em 7 passos */}
            <button
              onClick={() => onAbrirDetalhe(item)}
              className="text-[11px] font-semibold text-blue-950 bg-blue-50/80 hover:bg-blue-100 border border-blue-200/60 px-2 py-1 rounded-lg transition-colors cursor-pointer"
              title="Abrir roteiro em 7 passos e dispositivos normativos"
            >
              Ver Roteiro
            </button>

            {/* Seletor de Status de Estudo */}
            <select
              value={item.status}
              onChange={(e) => onStatusChange(item.id, e.target.value as StatusEstudo)}
              className={`text-xs font-semibold px-2.5 py-1 rounded-lg transition-colors cursor-pointer focus:outline-none ${statusColors[item.status].class}`}
            >
              <option value="nao_iniciado">Não iniciado</option>
              <option value="em_andamento">Em andamento</option>
              <option value="concluido">Concluído</option>
              <option value="em_revisao">Em revisão</option>
            </select>
          </div>

        </div>
      </div>

      {/* Renderiza nós filhos recursivamente */}
      {temFilhos && isExpanded && (
        <div className="space-y-1.5">
          {filhos.map(filho => (
            <RenderItemTree
              key={filho.id}
              item={filho}
              todosItens={todosItens}
              expandedNodes={expandedNodes}
              toggleNode={toggleNode}
              onStatusChange={onStatusChange}
              onPrioridadeChange={onPrioridadeChange}
              onProximaRevisaoChange={onProximaRevisaoChange}
              onRegistrarEstudo={onRegistrarEstudo}
              onAbrirDetalhe={onAbrirDetalhe}
              onAbrirMaterial={onAbrirMaterial}
            />
          ))}
        </div>
      )}
    </div>
  );
};
