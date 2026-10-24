import React from 'react';
import { useApp } from '../../context/AppContext';
import { TabId } from '../../types';
import { 
  LayoutDashboard, 
  FileText, 
  FolderTree, 
  CalendarCheck,
  Target, 
  Bot, 
  TrendingUp,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  BarChart2
} from 'lucide-react';
import { calculatePendingReviewsCount } from '../../utils/studyCalculations';

interface NavItem {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  badge?: string;
}

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, assuntos } = useApp();
  const revisoesPendentes = calculatePendingReviewsCount(assuntos);

  const navItems: NavItem[] = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: LayoutDashboard,
      description: 'Visão geral da preparação' 
    },
    { 
      id: 'concurso', 
      label: 'Meu Concurso', 
      icon: FileText,
      description: 'Edital, banca, cargo e metas' 
    },
    { 
      id: 'conteudo', 
      label: 'Conteúdo Programático', 
      icon: FolderTree,
      description: 'Árvore e dispositivos legais' 
    },
    { 
      id: 'plano', 
      label: 'Meu Plano de Preparação', 
      icon: CalendarCheck,
      description: 'Metas diárias e cronograma'
    },
    { 
      id: 'central', 
      label: 'Central de Estudos', 
      icon: Target,
      description: 'Atividades e revisões do dia' 
    },
    { 
      id: 'banca', 
      label: 'Análise da Banca', 
      icon: BarChart2,
      description: 'Estatística FGV e incidência',
      badge: '840q'
    },
    { 
      id: 'mentor', 
      label: 'Mentor de IA', 
      icon: Bot,
      description: 'Dúvidas e orientações' 
    },
    { 
      id: 'desempenho', 
      label: 'Desempenho', 
      icon: TrendingUp,
      description: 'Métricas reais e evolução' 
    }
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 bg-white border-r border-slate-200 flex-shrink-0 min-h-[calc(100vh-4rem)] p-4 justify-between">
      <div className="space-y-1.5">
        <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Navegação Principal
        </p>
        
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all group ${
                isActive
                  ? 'bg-blue-950 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-5 h-5 flex-shrink-0 transition-colors ${
                    isActive ? 'text-blue-300' : 'text-slate-500 group-hover:text-slate-800'
                  }`}
                />
                <div>
                  <div className="text-sm font-semibold flex items-center gap-1.5">
                    {item.label}
                    {item.id === 'plano' && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                        isActive ? 'bg-blue-800 text-blue-100' : 'bg-blue-50 text-blue-900 border border-blue-200'
                      }`}>
                        IA
                      </span>
                    )}
                    {item.id === 'central' && revisoesPendentes > 0 && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                        isActive ? 'bg-amber-400 text-blue-950' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {revisoesPendentes}
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-xs leading-none mt-0.5 truncate max-w-[145px] ${
                      isActive ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </div>
                </div>
              </div>
              <ChevronRight
                className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${
                  isActive ? 'text-blue-300 opacity-100' : 'text-slate-400'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Stage 2 Architecture Badge */}
      <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-xs space-y-1.5 text-slate-600">
        <div className="flex items-center gap-1.5 font-semibold text-slate-900">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Etapa 2: Motor Adaptativo</span>
        </div>
        <p className="text-[11px] leading-relaxed text-slate-500">
          Metas inteligentes em 7 passos, análise do edital com revisão guiada e priorização multi-fator explicável.
        </p>
      </div>
    </aside>
  );
};
