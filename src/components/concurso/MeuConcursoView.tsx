import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Disciplina } from '../../types';
import { 
  Building2, 
  FileText, 
  Upload, 
  Plus, 
  Trash2, 
  Save, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Calendar,
  Clock,
  BookOpen,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { AcompanhamentoAnaliseModal } from '../analise/AcompanhamentoAnaliseModal';

export const MeuConcursoView: React.FC = () => {
  const { 
    concurso, 
    salvarConcurso, 
    disciplinas, 
    salvarDisciplinas,
    adicionarDisciplina,
    removerDisciplina,
    iniciarFluxoAnaliseEdital,
    setActiveTab
  } = useApp();

  // Estados do formulário
  const [nome, setNome] = useState(concurso?.nome || '');
  const [orgao, setOrgao] = useState(concurso?.orgao || '');
  const [cargo, setCargo] = useState(concurso?.cargo || '');
  const [banca, setBanca] = useState(concurso?.banca || '');
  const [dataProva, setDataProva] = useState(concurso?.dataProva || '');
  const [horasSemana, setHorasSemana] = useState(concurso?.horasDisponiveisSemana || 20);
  const [metaDiariaMinutos, setMetaDiariaMinutos] = useState(concurso?.metaDiariaMinutos || 180);
  const [observacoes, setObservacoes] = useState(concurso?.observacoes || '');
  
  // Edital PDF state
  const [editalNome, setEditalNome] = useState(concurso?.editalArquivoNome || '');
  const [editalTamanho, setEditalTamanho] = useState(concurso?.editalTamanhoBytes || 0);

  // Lista local de disciplinas para edição
  const [disciplinasLocais, setDisciplinasLocais] = useState<Disciplina[]>(disciplinas);

  // Nova disciplina input rápido
  const [novaDiscNome, setNovaDiscNome] = useState('');
  const [novaDiscPeso, setNovaDiscPeso] = useState<number>(1);

  // Notificação de sucesso ao salvar
  const [salvoFeedback, setSalvoFeedback] = useState(false);
  const [isModalAnaliseAberto, setIsModalAnaliseAberto] = useState(false);

  // Sincroniza se o concurso mudar
  useEffect(() => {
    if (concurso) {
      setNome(concurso.nome);
      setOrgao(concurso.orgao);
      setCargo(concurso.cargo);
      setBanca(concurso.banca);
      setDataProva(concurso.dataProva);
      setHorasSemana(concurso.horasDisponiveisSemana);
      setMetaDiariaMinutos(concurso.metaDiariaMinutos);
      setObservacoes(concurso.observacoes);
      setEditalNome(concurso.editalArquivoNome || '');
      setEditalTamanho(concurso.editalTamanhoBytes || 0);
    }
    setDisciplinasLocais(disciplinas);
  }, [concurso, disciplinas]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEditalNome(file.name);
      setEditalTamanho(file.size);
    }
  };

  const removerEdital = () => {
    setEditalNome('');
    setEditalTamanho(0);
  };

  const handleAdicionarDisciplina = () => {
    if (!novaDiscNome.trim()) return;
    const nova: Disciplina = {
      id: `disc-${Date.now()}`,
      nome: novaDiscNome.trim(),
      peso: Number(novaDiscPeso) || 1
    };
    const atualizada = [...disciplinasLocais, nova];
    setDisciplinasLocais(atualizada);
    salvarDisciplinas(atualizada);
    setNovaDiscNome('');
    setNovaDiscPeso(1);
  };

  const handleRemoverDisciplina = (id: string) => {
    const atualizada = disciplinasLocais.filter(d => d.id !== id);
    setDisciplinasLocais(atualizada);
    removerDisciplina(id);
  };

  const handleAtualizarPesoDisciplina = (id: string, novoPeso: number) => {
    const atualizada = disciplinasLocais.map(d => d.id === id ? { ...d, peso: Math.max(1, novoPeso) } : d);
    setDisciplinasLocais(atualizada);
    salvarDisciplinas(atualizada);
  };

  const salvarDados = () => {
    if (!nome.trim() || !cargo.trim()) {
      alert('Por favor, preencha o Nome do Concurso e o Cargo.');
      return false;
    }

    salvarConcurso({
      nome: nome.trim(),
      orgao: orgao.trim(),
      cargo: cargo.trim(),
      banca: banca.trim(),
      dataProva,
      editalArquivoNome: editalNome || undefined,
      editalTamanhoBytes: editalTamanho || undefined,
      editalUploadData: editalNome ? (concurso?.editalUploadData || new Date().toISOString().split('T')[0]) : undefined,
      horasDisponiveisSemana: Number(horasSemana) || 20,
      metaDiariaMinutos: Number(metaDiariaMinutos) || 180,
      observacoes: observacoes.trim()
    });

    salvarDisciplinas(disciplinasLocais);
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (salvarDados()) {
      setSalvoFeedback(true);
      setTimeout(() => setSalvoFeedback(false), 3000);
    }
  };

  const handleSalvarEAnalisar = () => {
    if (salvarDados()) {
      setIsModalAnaliseAberto(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-900 mb-1">
              Configuração Estratégica
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Meu Concurso
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Cadastre e gerencie as informações do edital, banca, disciplinas e suas metas de estudo.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {editalNome && (
              <button
                type="button"
                onClick={() => setIsModalAnaliseAberto(true)}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-blue-50 text-blue-950 border border-blue-200 hover:bg-blue-100 transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-700" />
                Acompanhar Análise (7 Etapas)
              </button>
            )}

            {salvoFeedback && (
              <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-xl border border-emerald-200 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Salvo com sucesso!</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Seção 1: Dados Gerais do Concurso */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="w-4 h-4 text-blue-900" />
            Dados do Concurso e Cargo
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nome do Concurso <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Ex: Receita Federal 2026"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Órgão Público
              </label>
              <input
                type="text"
                placeholder="Ex: Secretaria Especial da Receita Federal"
                value={orgao}
                onChange={(e) => setOrgao(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Cargo Pretendido <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Ex: Auditor-Fiscal da Receita Federal"
                value={cargo}
                onChange={(e) => setCargo(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Banca Examinadora
              </label>
              <input
                type="text"
                placeholder="Ex: FGV, Cebraspe, FCC, Vunesp"
                value={banca}
                onChange={(e) => setBanca(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Data Prevista da Prova
              </label>
              <input
                type="date"
                value={dataProva}
                onChange={(e) => setDataProva(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Edital em PDF
              </label>
              {editalNome ? (
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 text-blue-900 flex-shrink-0" />
                    <span className="font-medium text-slate-800 truncate">{editalNome}</span>
                    {editalTamanho > 0 && (
                      <span className="text-slate-400 text-[10px]">
                        ({Math.round(editalTamanho / 1024)} KB)
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={removerEdital}
                    className="text-slate-400 hover:text-red-600 p-1"
                    title="Remover arquivo do edital"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg border border-dashed border-slate-300 cursor-pointer transition-colors">
                  <Upload className="w-4 h-4 text-slate-500" />
                  <span>Selecionar arquivo PDF do edital</span>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>
        </div>

        {/* Seção 2: Disciplinas e Pesos */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-900" />
                Disciplinas e Pesos do Edital
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Defina os pesos de cada disciplina conforme discriminado no edital da banca examinadora.
              </p>
            </div>
          </div>

          {/* Adicionar Disciplina Rápido */}
          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <input
              type="text"
              placeholder="Nome da disciplina (ex: Direito Tributário)"
              value={novaDiscNome}
              onChange={(e) => setNovaDiscNome(e.target.value)}
              className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAdicionarDisciplina();
                }
              }}
            />
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-600 whitespace-nowrap">Peso:</label>
              <input
                type="number"
                min="1"
                max="10"
                value={novaDiscPeso}
                onChange={(e) => setNovaDiscPeso(parseInt(e.target.value) || 1)}
                className="w-20 px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
              <button
                type="button"
                onClick={handleAdicionarDisciplina}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-950 text-white hover:bg-blue-900 transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                Adicionar
              </button>
            </div>
          </div>

          {/* Lista de Disciplinas Cadastradas */}
          {disciplinasLocais.length === 0 ? (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center text-xs text-slate-500">
              Nenhuma disciplina cadastrada. Adicione as disciplinas acima para calcular pesos e desempenho.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {disciplinasLocais.map((d) => (
                <div key={d.id} className="p-3 bg-white flex items-center justify-between gap-4">
                  <div className="font-medium text-sm text-slate-900 truncate">
                    {d.nome}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <span>Peso:</span>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={d.peso}
                        onChange={(e) => handleAtualizarPesoDisciplina(d.id, parseInt(e.target.value) || 1)}
                        className="w-14 px-2 py-1 text-xs text-center rounded border border-slate-200 font-semibold focus:outline-none focus:ring-1 focus:ring-blue-900"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoverDisciplina(d.id)}
                      className="text-slate-400 hover:text-red-600 p-1 rounded transition-colors"
                      title="Excluir disciplina"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Seção 3: Metas e Horários Disponíveis */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Clock className="w-4 h-4 text-blue-900" />
            Disponibilidade e Metas de Estudo
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Horas Disponíveis por Semana (horas)
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={horasSemana}
                onChange={(e) => setHorasSemana(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                Utilizado para o cálculo de ciclo de estudos semanal.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Meta Diária de Estudo (minutos)
              </label>
              <input
                type="number"
                min="15"
                max="720"
                step="15"
                value={metaDiariaMinutos}
                onChange={(e) => setMetaDiariaMinutos(parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">
                Exemplo: 180 min = 3 horas líquidas de estudo por dia.
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Observações Pessoais e Estratégia
            </label>
            <textarea
              rows={3}
              placeholder="Ex: Focar em jurisprudência do STJ nos fins de semana. Resoluções da banca FGV às terças e quintas."
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
          </div>
        </div>

        {/* Rodapé com Botões: Salvar e Salvar & Analisar Edital */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <p className="text-xs text-slate-500">
            As alterações são salvas localmente e sincronizáveis no banco de dados.
          </p>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="submit"
              className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Save className="w-4 h-4 text-slate-600" />
              Salvar
            </button>

            <button
              type="button"
              onClick={handleSalvarEAnalisar}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-blue-950 text-white font-bold text-xs hover:bg-blue-900 transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-blue-300" />
              Salvar e Analisar Edital (7 Etapas)
            </button>
          </div>
        </div>

      </form>

      {/* Modal das 7 Etapas e Revisão do Plano */}
      <AcompanhamentoAnaliseModal
        isOpen={isModalAnaliseAberto}
        onClose={() => setIsModalAnaliseAberto(false)}
      />

    </div>
  );
};
