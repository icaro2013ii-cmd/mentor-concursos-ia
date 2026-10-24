import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, X, CheckCircle2, RotateCcw } from 'lucide-react';
import { formatMinutes } from '../../utils/studyCalculations';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const EditarDisponibilidadeModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { concurso, atualizarDisponibilidade } = useApp();

  const [horasSemana, setHorasSemana] = useState(concurso?.horasDisponiveisSemana || 20);
  const [metaDiariaMinutos, setMetaDiariaMinutos] = useState(concurso?.metaDiariaMinutos || 180);
  const [feedback, setFeedback] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    atualizarDisponibilidade(Number(horasSemana) || 20, Number(metaDiariaMinutos) || 180);
    setFeedback(true);
    setTimeout(() => {
      setFeedback(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div 
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-disponibilidade-titulo"
      >
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-900" />
            <h3 id="modal-disponibilidade-titulo" className="text-base font-bold text-slate-900">
              Editar Disponibilidade e Metas
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Horas Disponíveis na Semana (horas)
            </label>
            <input
              type="number"
              min="5"
              max="100"
              value={horasSemana}
              onChange={(e) => setHorasSemana(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              required
            />
            <span className="text-[11px] text-slate-400 mt-1 block">
              Base semanal para redistribuição do ciclo pelo motor adaptativo.
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Meta Diária de Estudo (minutos)
            </label>
            <input
              type="number"
              min="30"
              max="720"
              step="15"
              value={metaDiariaMinutos}
              onChange={(e) => setMetaDiariaMinutos(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              required
            />
            <div className="flex gap-2 mt-2">
              {[120, 180, 240, 300].map(mins => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setMetaDiariaMinutos(mins)}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-colors ${
                    metaDiariaMinutos === mins 
                      ? 'bg-blue-950 text-white border-blue-950' 
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  {formatMinutes(mins)}
                </button>
              ))}
            </div>
          </div>

          {feedback && (
            <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Disponibilidade atualizada e plano recalculado!</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold bg-blue-950 text-white hover:bg-blue-900 rounded-lg shadow-sm"
            >
              Salvar e Recalcular
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
