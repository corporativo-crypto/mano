import { useState } from 'react';
import { ArrowLeft, Save, Plus, Trash2, CheckCircle } from 'lucide-react';
import { Question, Option } from '../types';
import { cn } from '../lib/utils';

interface QuestionCreatorProps {
  onSave: (question: Question, levelId: string) => void;
  onBack: () => void;
  levels: { id: string; title: string }[];
}

export function QuestionCreator({ onSave, onBack, levels }: QuestionCreatorProps) {
  const [selectedLevel, setSelectedLevel] = useState(levels[0]?.id || '');
  const [text, setText] = useState('');
  const [context, setContext] = useState('');
  const [hint, setHint] = useState('');
  const [explanation, setExplanation] = useState('');
  const [options, setOptions] = useState<Option[]>([
    { id: 'a', text: '', correct: false },
    { id: 'b', text: '', correct: false },
    { id: 'c', text: '', correct: false },
    { id: 'd', text: '', correct: false },
  ]);

  const handleOptionChange = (id: string, field: 'text' | 'correct', value: string | boolean) => {
    setOptions(prev => prev.map(opt => {
      if (opt.id === id) {
        return { ...opt, [field]: value };
      }
      if (field === 'correct' && value === true) {
        // Ensure only one correct option
        return { ...opt, correct: false };
      }
      return opt;
    }));
  };

  const handleSave = () => {
    if (!text || !context || !hint || !explanation || !selectedLevel) {
      alert("Por favor, preencha todos os campos.");
      return;
    }
    
    const correctOption = options.find(o => o.correct);
    if (!correctOption) {
      alert("Selecione uma opção correta.");
      return;
    }

    if (options.some(o => !o.text)) {
      alert("Preencha o texto de todas as opções.");
      return;
    }

    const newQuestion: Question = {
      id: `custom-${Date.now()}`,
      text,
      context,
      hint,
      options,
      explanation
    };

    onSave(newQuestion, selectedLevel);
    
    // Reset form
    setText('');
    setContext('');
    setHint('');
    setExplanation('');
    setOptions([
      { id: 'a', text: '', correct: false },
      { id: 'b', text: '', correct: false },
      { id: 'c', text: '', correct: false },
      { id: 'd', text: '', correct: false },
    ]);
    alert("Questão salva com sucesso!");
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20 font-sans">
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="p-2 text-zinc-400 hover:text-white transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Voltar ao Painel</span>
          </button>
          <h1 className="text-lg font-bold text-emerald-400">Criador de Questões</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        
        {/* Level Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Nível / Fase</label>
          <select 
            value={selectedLevel} 
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
          >
            {levels.map(l => (
              <option key={l.id} value={l.id}>{l.title}</option>
            ))}
          </select>
        </div>

        {/* Question Text */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Enunciado da Questão</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all resize-none"
            placeholder="Digite a pergunta aqui..."
          />
        </div>

        {/* Context */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Contexto Teórico</label>
          <textarea
            value={context}
            onChange={(e) => setContext(e.target.value)}
            rows={3}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all resize-none"
            placeholder="Explique o conceito por trás da pergunta..."
          />
        </div>

        {/* Hint */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Dica de Raciocínio (HTML permitido)</label>
          <textarea
            value={hint}
            onChange={(e) => setHint(e.target.value)}
            rows={3}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all resize-none font-mono text-sm"
            placeholder="Use <br/> para quebra de linha..."
          />
        </div>

        {/* Options */}
        <div className="space-y-4">
          <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Opções de Resposta</label>
          <div className="grid gap-4">
            {options.map((option) => (
              <div key={option.id} className="flex items-center gap-4 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800 text-zinc-400 font-bold shrink-0">
                  {option.id.toUpperCase()}
                </div>
                <input
                  type="text"
                  value={option.text}
                  onChange={(e) => handleOptionChange(option.id, 'text', e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder-zinc-600"
                  placeholder={`Opção ${option.id.toUpperCase()}`}
                />
                <button
                  onClick={() => handleOptionChange(option.id, 'correct', true)}
                  className={cn(
                    "p-2 rounded-lg transition-colors",
                    option.correct 
                      ? "bg-emerald-500 text-black shadow-lg shadow-emerald-500/20" 
                      : "bg-zinc-800 text-zinc-500 hover:bg-zinc-700"
                  )}
                  title="Marcar como correta"
                >
                  <CheckCircle size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Explanation */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Explicação Detalhada (HTML permitido)</label>
          <p className="text-xs text-zinc-500 mb-2">Use &lt;mark&gt;texto&lt;/mark&gt; para destacar partes importantes.</p>
          <textarea
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            rows={6}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all resize-none font-mono text-sm"
            placeholder="<strong>Análise:</strong><br/>..."
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2"
        >
          <Save size={20} />
          <span>Salvar Questão no Banco de Dados</span>
        </button>

      </main>
    </div>
  );
}
