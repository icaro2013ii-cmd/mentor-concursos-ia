import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Clock, CheckCircle2, BookOpen, HelpCircle } from 'lucide-react';

export const RegistrarEstudoModal: React.FC = () => {
  const { 
    isModalEstudoAberto, 
    fecharModalEstudo, 
    disciplinas, 
    assuntos, 
    adicionarSessaoEstudo, 
    disciplinaSelecionadaParaEstudo 
  } = useApp();

  const [disciplinaId, setDisciplinaId] = useState<string>('');
  const [itemId, setItemId] = useState<string>('');
  const [duracaoMinutos, setDuracaoMinutos] = useState<number>(60);
  const [questoesFeitas, setQuestoesFeitas] = useState<number>(0);
  const [questoesAcertos, setQuestoesAcertos] = useState<number>(0);
  const [tipo, setTipo] = useState<'teoria' | 'questoes' | 'revisao'>('teoria');
  const [observacoes, setObservacoes] = useState<string>('');

  useEffect(() => {
    if (disciplinaSelecionadaParaEstudo) {
      setDisciplinaId(disciplinaSelecionadaParaEstudo);
    } else if (disciplinas.length > 0 && !disciplinaId) {
      setDisciplinaId(disciplinas[0].id);
    }
  }, [disciplinaSelecionadaParaEstudo, disciplinas, disciplinaId]);

  if (!isModalEstudoAberto) return null;

  const assuntosDisponiveis = assuntos.filter(
    a => a.disciplinaId === disciplinaId && (!a.isSugestaoIA || a.statusSugestao === 'aceita')
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!disciplinaId && disciplinas.length > 0) return;

    const disc = disciplinas.find(d => d.id === disciplinaId);
    const discNome = disc ? disc.nome : 'Estudo Geral';

    const hoje = new Date().toISOString().split('T')[0];

    adicionarSessaoEstudo({
      disciplinaId: disciplinaId || 'geral',
      disciplinaNome: discNome,
      itemId: itemId || undefined,
      data: hoje,
      duracaoMinutos: Number(duracaoMinutos) || 0,
      questoesFeitas: Number(questoesFeitas) || 0,
      questoesAcertos: Math.min(Number(questoesFeitas) || 0, Number(questoesAcertos) || 0),
      tipo,
      observacoes: observacoes.trim() || undefined
    });

    fecharModalEstudo();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div 
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-registro-titulo"
      >
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-950 text-white flex items-center justify-center">
              <Clock className="w-4 h-4 text-blue-300" />
            </div>
            <div>
              <h3 id="modal-registro-titulo" className="text-base font-bold text-slate-900">
                Registrar Sessão de Estudo
              </h3>
              <p className="text-xs text-slate-500">
                Atualiza seu tempo diário e o desempenho real nas disciplinas
              </p>
            </div>
          </div>
          <button
            onClick={fecharModalEstudo}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-200/60 transition-colors"
            aria-label="Fechar janela"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {disciplinas.length === 0 ? (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
              Nenhuma disciplina cadastrada ainda. Configure seu concurso na aba <strong>Meu Concurso</strong> para vincular o tempo a disciplinas específicas, ou registre uma sessão avulsa abaixo.
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Disciplina
              </label>
              <select
                value={disciplinaId}
                onChange={(e) => {
                  setDisciplinaId(e.target.value);
                  setItemId('');
                }}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
              >
                {disciplinas.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.nome} (Peso {d.peso})
                  </option>
                ))}
              </select>
            </div>
          )}

          {assuntosDisponiveis.length > 0 && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tópico ou Dispositivo Legal (Opcional)
              </label>
              <select
                value={itemId}
                onChange={(e) => setItemId(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
              >
                <option value="">Nenhum tópico específico selecionado</option>
                {assuntosDisponiveis.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.nivel === 'artigo_legal' ? '§ ' : '• '} {a.titulo}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tempo Estudado (minutos)
              </label>
              <input
                type="number"
                min="5"
                max="720"
                step="5"
                value={duracaoMinutos}
                onChange={(e) => setDuracaoMinutos(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
                required
              />
              <div className="flex gap-1.5 mt-1.5">
                {[30, 45, 60, 90].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setDuracaoMinutos(mins)}
                    className="text-[11px] px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tipo de Atividade
              </label>
              <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value as any)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900"
              >
                <option value="teoria">Teoria / Legislação</option>
                <option value="questoes">Resolução de Questões</option>
                <option value="revisao">Revisão Espaçada</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-1 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Questões Realizadas
              </label>
              <input
                type="number"
                min="0"
                max="500"
                value={questoesFeitas}
                onChange={(e) => setQuestoesFeitas(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Acertos Confirmados
              </label>
              <input
                type="number"
                min="0"
                max={questoesFeitas}
                value={questoesAcertos}
                onChange={(e) => setQuestoesAcertos(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Anotações Pessoais (Opcional)
            </label>
            <input
              type="text"
              placeholder="Ex: Pegadinhas da banca sobre prescrição intercorrente"
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={fecharModalEstudo}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold bg-blue-950 text-white hover:bg-blue-900 rounded-lg transition-colors shadow-sm"
            >
              Confirmar Registro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
