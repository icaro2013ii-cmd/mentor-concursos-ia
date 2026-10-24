import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  GraduationCap, 
  PlusCircle, 
  RotateCcw, 
  Sparkles, 
  BookOpen, 
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { calculateDaysRemaining } from '../../utils/studyCalculations';

export const Navbar: React.FC = () => {
  const { 
    concurso, 
    abrirModalEstudo, 
    carregarDadosExemplo, 
    restaurarEstadoVazio,
    setActiveTab
  } = useApp();

  const diasRestantes = concurso?.dataProva ? calculateDaysRemaining(concurso.dataProva) : null;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 rounded-lg p-1"
            aria-label="Ir para o Dashboard"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-950 flex items-center justify-center text-white shadow-sm ring-1 ring-blue-900/10">
              <GraduationCap className="w-5 h-5 text-blue-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-bold tracking-tight text-slate-900">Mentor Concursos</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200/60">IA</span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">Preparação Estratégica</p>
            </div>
          </button>
        </div>

        {/* Center / Exam status reminder if configured */}
        {concurso ? (
          <div className="hidden md:flex items-center gap-3 px-3.5 py-1.5 bg-slate-50 rounded-xl border border-slate-200 text-xs">
            <span className="font-semibold text-slate-900 truncate max-w-[200px]" title={concurso.nome}>
              {concurso.nome}
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-600 font-medium truncate max-w-[150px]">{concurso.cargo}</span>
            {diasRestantes !== null && (
              <>
                <span className="text-slate-300">|</span>
                <span className={`font-semibold flex items-center gap-1 ${
                  diasRestantes <= 30 ? 'text-amber-700' : 'text-blue-900'
                }`}>
                  <Calendar className="w-3.5 h-3.5" />
                  {diasRestantes > 0 
                    ? `${diasRestantes} dias restantes` 
                    : diasRestantes === 0 
                      ? 'Prova hoje!' 
                      : 'Prova realizada'}
                </span>
              </>
            )}
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 bg-amber-50/70 border border-amber-200/70 px-3 py-1.5 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span>Nenhum concurso ativo cadastrado</span>
          </div>
        )}

        {/* Actions & Prototype Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick study logger button */}
          <button
            onClick={() => abrirModalEstudo()}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-blue-950 text-white hover:bg-blue-900 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-900"
            title="Registrar tempo estudado e questões resolvidas hoje"
          >
            <PlusCircle className="w-4 h-4 text-blue-300" />
            <span className="hidden sm:inline">Registrar Estudo</span>
            <span className="sm:hidden">Estudo</span>
          </button>

          {/* Demonstration toggle for rapid evaluation of filled vs empty states */}
          {concurso ? (
            <button
              onClick={restaurarEstadoVazio}
              className="text-xs px-2.5 py-2 text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors border border-slate-200"
              title="Restaurar estado vazio para testar fluxo de configuração do zero"
            >
              <RotateCcw className="w-3.5 h-3.5 inline mr-1" />
              <span className="hidden lg:inline">Testar Estado Vazio</span>
            </button>
          ) : (
            <button
              onClick={carregarDadosExemplo}
              className="text-xs px-2.5 py-2 text-blue-950 font-medium bg-blue-50/80 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200/60"
              title="Carregar dados de exemplo realistas (Receita Federal)"
            >
              <Sparkles className="w-3.5 h-3.5 inline mr-1 text-blue-700" />
              <span className="hidden sm:inline">Carregar Exemplo (RFB)</span>
              <span className="sm:hidden">Exemplo</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
