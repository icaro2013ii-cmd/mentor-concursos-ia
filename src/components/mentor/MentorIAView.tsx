import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Bot, 
  Send, 
  Sparkles, 
  HelpCircle, 
  BookOpen, 
  CheckCircle2, 
  ShieldCheck, 
  MessageSquare,
  FileQuestion,
  CalendarCheck,
  Info
} from 'lucide-react';

interface Mensagem {
  id: string;
  autor: 'mentor' | 'usuario' | 'sistema';
  texto: string;
  hora: string;
  referencias?: string[];
}

export const MentorIAView: React.FC = () => {
  const { concurso, disciplinas, assuntos } = useApp();

  const [modoMentoria, setModoMentoria] = useState<'duvidas' | 'questoes' | 'revisoes'>('duvidas');
  const [disciplinaFoco, setDisciplinaFoco] = useState<string>('todas');
  const [inputTexto, setInputTexto] = useState('');
  
  const [mensagens, setMensagens] = useState<Mensagem[]>([
    {
      id: 'msg-1',
      autor: 'mentor',
      texto: concurso 
        ? `Olá! Sou seu Mentor de Estudos especializado em concursos públicos. Estou configurado com as diretrizes do seu edital para ${concurso.cargo || 'o cargo almejado'} (${concurso.banca || 'banca definida'}). Como posso auxiliar sua preparação hoje?`
        : 'Olá! Sou seu Mentor de Estudos especializado em concursos públicos. Configure seu concurso em "Meu Concurso" para que eu possa correlacionar suas dúvidas diretamente com o edital e o estilo da banca.',
      hora: '08:00',
      referencias: concurso ? ['Edital Mapeado', 'Jurisprudência STF/STJ', 'Histórico de Provas'] : []
    }
  ]);

  const [avisoEnvio, setAvisoEnvio] = useState<string | null>(null);

  const sugestoesPrompts = [
    {
      label: 'Pegadinhas da banca',
      texto: `Quais são as principais pegadinhas da banca ${concurso?.banca || 'examinadora'} nos artigos de Direito Administrativo?`
    },
    {
      label: 'Art. 37 da CF/88',
      texto: 'Explique os princípios expressos e as exceções ao teto remuneratório no Art. 37 da CF/88.'
    },
    {
      label: 'Diferença Inexigibilidade vs Dispensa',
      texto: 'Qual o critério distintivo entre inexigibilidade e dispensa de licitação na Lei nº 14.133/2021?'
    },
    {
      label: 'Plano de Revisão',
      texto: 'Como distribuir os ciclos de revisão nas próximas semanas considerando o peso das disciplinas do edital?'
    }
  ];

  const handleEnviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputTexto.trim()) return;

    const agora = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const novaMsgUsuario: Mensagem = {
      id: `usr-${Date.now()}`,
      autor: 'usuario',
      texto: inputTexto.trim(),
      hora: agora
    };

    const novaMsgSistema: Mensagem = {
      id: `sys-${Date.now() + 1}`,
      autor: 'sistema',
      texto: 'Interface visual pronta para recepção de requisições. A geração em tempo real será ativada na próxima etapa com a integração da API segura no backend Node.js (sem expor credenciais no navegador).',
      hora: agora
    };

    setMensagens(prev => [...prev, novaMsgUsuario, novaMsgSistema]);
    setInputTexto('');
    setAvisoEnvio('Mensagem registrada na interface. A API real será conectada na próxima fase.');
    setTimeout(() => setAvisoEnvio(null), 4000);
  };

  const aplicarPrompt = (texto: string) => {
    setInputTexto(texto);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      
      {/* Header com identidade do mentor */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-950 text-white flex items-center justify-center ring-1 ring-blue-900/10 shadow-xs">
              <Bot className="w-6 h-6 text-blue-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-slate-900">
                  Mentor de IA
                </h1>
                <span className="text-[11px] font-semibold text-blue-900 bg-blue-50 border border-blue-200/80 px-2 py-0.5 rounded-full">
                  Fase Visual
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Orientador inteligente especializado no estilo das bancas, doutrina e legislação.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Arquitetura segura com proxy em Node.js planejada</span>
          </div>
        </div>

        {/* Seletores de Contexto e Modo de Mentoria */}
        <div className="grid sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Modo de Mentoria
            </label>
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
              <button
                onClick={() => setModoMentoria('duvidas')}
                className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors ${
                  modoMentoria === 'duvidas' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Dúvidas Teóricas
              </button>
              <button
                onClick={() => setModoMentoria('questoes')}
                className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors ${
                  modoMentoria === 'questoes' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Análise de Questões
              </button>
              <button
                onClick={() => setModoMentoria('revisoes')}
                className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors ${
                  modoMentoria === 'revisoes' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Estratégia de Revisão
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Disciplina em Foco
            </label>
            <select
              value={disciplinaFoco}
              onChange={(e) => setDisciplinaFoco(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-900"
            >
              <option value="todas">Todas as disciplinas do edital</option>
              {disciplinas.map(d => (
                <option key={d.id} value={d.id}>{d.nome}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Caixa de Conversa */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-[520px] overflow-hidden">
        
        {/* Histórico de Mensagens */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {mensagens.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.autor === 'usuario' 
                  ? 'items-end' 
                  : msg.autor === 'sistema' 
                    ? 'items-center' 
                    : 'items-start'
              }`}
            >
              {msg.autor === 'sistema' ? (
                <div className="max-w-md p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs text-center space-y-1">
                  <div className="flex items-center justify-center gap-1.5 font-bold text-blue-950">
                    <Info className="w-3.5 h-3.5 text-blue-800" />
                    <span>Status da Arquitetura</span>
                  </div>
                  <p>{msg.texto}</p>
                </div>
              ) : (
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 space-y-2 ${
                    msg.autor === 'usuario'
                      ? 'bg-blue-950 text-white rounded-br-xs'
                      : 'bg-slate-50 border border-slate-200/90 text-slate-800 rounded-bl-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-[11px] opacity-75">
                    <span className="font-semibold">
                      {msg.autor === 'usuario' ? 'Você' : 'Mentor Concursos IA'}
                    </span>
                    <span>{msg.hora}</span>
                  </div>

                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {msg.texto}
                  </p>

                  {msg.referencias && msg.referencias.length > 0 && (
                    <div className="pt-2 border-t border-slate-200/60 flex flex-wrap gap-1.5">
                      {msg.referencias.map((ref, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200"
                        >
                          {ref}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Sugestões Rápidas de Perguntas */}
        <div className="p-3 bg-slate-50/80 border-t border-slate-100 flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap pl-1">
            Sugestões:
          </span>
          {sugestoesPrompts.map((sug, idx) => (
            <button
              key={idx}
              onClick={() => aplicarPrompt(sug.texto)}
              className="text-xs px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 whitespace-nowrap transition-colors flex-shrink-0"
            >
              {sug.label}
            </button>
          ))}
        </div>

        {/* Input de Mensagem */}
        <form onSubmit={handleEnviar} className="p-3 sm:p-4 bg-white border-t border-slate-200">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Digite sua dúvida teórica, questão ou solicitação de revisão..."
              value={inputTexto}
              onChange={(e) => setInputTexto(e.target.value)}
              className="flex-1 px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-blue-950 text-white hover:bg-blue-900 transition-colors shadow-xs flex-shrink-0"
              aria-label="Enviar mensagem"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          {avisoEnvio && (
            <p className="text-[11px] text-blue-950 font-medium mt-1.5 px-1 animate-fade-in">
              {avisoEnvio}
            </p>
          )}
        </form>

      </div>

    </div>
  );
};
