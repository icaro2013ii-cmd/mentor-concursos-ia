/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { BottomNav } from './components/layout/BottomNav';
import { DashboardView } from './components/dashboard/DashboardView';
import { MeuConcursoView } from './components/concurso/MeuConcursoView';
import { ConteudoProgramaticoView } from './components/conteudo/ConteudoProgramaticoView';
import { MeuPlanoPreparacaoView } from './components/plano/MeuPlanoPreparacaoView';
import { CentralEstudosView } from './components/central/CentralEstudosView';
import { AnaliseBancaView } from './components/banca/AnaliseBancaView';
import { MentorIAView } from './components/mentor/MentorIAView';
import { DesempenhoView } from './components/desempenho/DesempenhoView';
import { RegistrarEstudoModal } from './components/modals/RegistrarEstudoModal';
import { DetalheTarefaEstudoModal } from './components/modals/DetalheTarefaEstudoModal';
import { MaterialEscalonadoModal } from './components/material/MaterialEscalonadoModal';

const AppContent: React.FC = () => {
  const { 
    activeTab, 
    materialSelecionado, 
    fecharMaterialEscalonado, 
    atualizarStatusCamadaMaterial,
    abrirModalEstudo 
  } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-blue-900 selection:text-white">
      <Navbar />

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto pb-24 lg:pb-12">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'concurso' && <MeuConcursoView />}
          {activeTab === 'conteudo' && <ConteudoProgramaticoView />}
          {activeTab === 'plano' && <MeuPlanoPreparacaoView />}
          {activeTab === 'central' && <CentralEstudosView />}
          {activeTab === 'banca' && <AnaliseBancaView />}
          {activeTab === 'mentor' && <MentorIAView />}
          {activeTab === 'desempenho' && <DesempenhoView />}
        </main>
      </div>

      <BottomNav />
      <RegistrarEstudoModal />
      <DetalheTarefaEstudoModal />
      <MaterialEscalonadoModal 
        item={materialSelecionado}
        isOpen={!!materialSelecionado}
        onClose={fecharMaterialEscalonado}
        onAtualizarStatusCamada={atualizarStatusCamadaMaterial}
        onIniciarQuestoes={(item) => {
          fecharMaterialEscalonado();
          abrirModalEstudo(item.disciplinaId);
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
