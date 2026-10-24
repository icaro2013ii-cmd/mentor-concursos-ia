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
  BarChart2
} from 'lucide-react';
import { calculatePendingReviewsCount } from '../../utils/studyCalculations';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, assuntos } = useApp();
  const revisoesPendentes = calculatePendingReviewsCount(assuntos);

  const tabs: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Início', icon: LayoutDashboard },
    { id: 'concurso', label: 'Concurso', icon: FileText },
    { id: 'conteudo', label: 'Edital', icon: FolderTree },
    { id: 'plano', label: 'Plano', icon: CalendarCheck },
    { id: 'central', label: 'Estudos', icon: Target },
    { id: 'banca', label: 'Banca', icon: BarChart2 },
    { id: 'mentor', label: 'Mentor', icon: Bot },
    { id: 'desempenho', label: 'Evolução', icon: TrendingUp },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-30 px-1 py-1.5 shadow-lg">
      <div className="grid grid-cols-8 gap-0.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-0.5 rounded-lg transition-colors relative ${
                isActive 
                  ? 'text-blue-950 font-bold' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-950' : 'text-slate-500'}`} />
                {tab.id === 'central' && revisoesPendentes > 0 && (
                  <span className="absolute -top-1 -right-2 w-3.5 h-3.5 bg-amber-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                    {revisoesPendentes}
                  </span>
                )}
              </div>
              <span className="text-[9px] mt-0.5 tracking-tight truncate max-w-[42px]">
                {tab.label}
              </span>
              {isActive && (
                <div className="w-1 h-1 bg-blue-950 rounded-full mt-0.5"></div>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
