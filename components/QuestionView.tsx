import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lightbulb, CheckCircle, XCircle, AlertTriangle, HelpCircle, BookOpen, Database, ChevronDown, ChevronUp } from 'lucide-react';
import { Question, Option } from '../types';
import { cn } from '../lib/utils';
import { Phase, Subject } from '../types'; // Não esquece de importar isso no topo!

// ... outros imports

interface QuestionViewProps {
  phase: Phase;
  subject: Subject;
  onBack: () => void;
}
interface QuestionViewProps {
  question: Question;
  onComplete: (success: boolean, usedHint: boolean, attempts: number) => void;
  onBack: () => void;
}

export function QuestionView({ question, onComplete, onBack }: QuestionViewProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [wrongOptions, setWrongOptions] = useState<string[]>([]);
  const [isContextOpen, setIsContextOpen] = useState(false);
  const [shake, setShake] = useState(false);

  // Reset state when question changes
  useEffect(() => {
    setSelectedOption(null);
    setAttempts(0);
    setShowHint(false);
    setIsCorrect(null);
    setFeedback(null);
    setShowExplanation(false);
    setWrongOptions([]);
    setIsContextOpen(false);
    setShake(false);
  }, [question.id]);

  const handleVerify = () => {
    if (!selectedOption) return;

    const correctOption = question.options.find(o => o.correct);
    const isAnswerCorrect = selectedOption === correctOption?.id;

    if (isAnswerCorrect) {
      setIsCorrect(true);
      // Determine feedback color/message based on attempts
      if (attempts === 0) {
        setFeedback("Excelente! Acerto de primeira. Sua base está sólida.");
      } else {
        setFeedback("Muito bem! Corrigiu o raciocínio e chegou lá.");
      }
      setShowExplanation(true); // Always show explanation at the end as requested
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setIsCorrect(false);
      setShake(true);
      setTimeout(() => setShake(false), 500);

      // Add to wrong options list to "gray out"
      setWrongOptions(prev => [...prev, selectedOption]);
      setSelectedOption(null); // Deselect so they can choose again

      if (newAttempts < 2) {
        setFeedback("Raciocínio impreciso. Essa opção está incorreta. Releia a dica e tente outra.");
      } else {
        setFeedback("Vamos analisar juntos o mecanismo dessa questão.");
        setShowExplanation(true);
      }
    }
  };

  const getFeedbackColor = () => {
    if (!isCorrect && attempts >= 2) return "bg-red-500/10 border-red-500/20 text-red-200"; // Failed
    if (isCorrect) {
      if (attempts === 0) return "bg-emerald-500/20 border-emerald-500/30 text-emerald-200"; // 1st try (Green/Pardo equivalent)
      return "bg-orange-500/10 border-orange-500/20 text-orange-200"; // 2nd try (Orange)
    }
    return "bg-zinc-800 border-zinc-700 text-zinc-300"; // Neutral
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={onBack}
            className="p-2 text-zinc-400 hover:text-white transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Voltar ao Painel</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
              Tentativas
            </div>
            <div className="flex gap-1">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className={cn(
                    "w-2 h-2 rounded-full transition-colors",
                    i < attempts ? "bg-red-500" : "bg-zinc-700"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Question Text */}
        <motion.div
          animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="bg-zinc-900/30 p-6 rounded-3xl border border-zinc-800/50"
        >
          <h2
            className="text-xl md:text-2xl font-medium leading-relaxed text-zinc-100"
            dangerouslySetInnerHTML={{ __html: question.text }}
          />

          {/* Data Box */}
          {question.data && (
            <div className="mt-6 p-4 bg-zinc-800/50 border border-zinc-700/50 rounded-xl flex items-start gap-3">
              <Database className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-indigo-300 mb-1 uppercase tracking-wider">Dados da Questão</h3>
                <div
                  className="text-zinc-300 text-sm font-mono leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: question.data }}
                />
              </div>
            </div>
          )}
        </motion.div>

        {/* Context Box (Collapsible) */}
        <div className="border border-blue-500/20 bg-blue-500/5 rounded-xl overflow-hidden">
          <button
            onClick={() => setIsContextOpen(!isContextOpen)}
            className="w-full flex items-center justify-between p-4 text-left hover:bg-blue-500/10 transition-colors"
          >
            <div className="flex items-center gap-3 text-blue-400 font-medium">
              <BookOpen className="w-5 h-5" />
              <span className="uppercase tracking-wider text-sm font-bold">Contexto Teórico</span>
            </div>
            {isContextOpen ? <ChevronUp className="w-5 h-5 text-blue-400" /> : <ChevronDown className="w-5 h-5 text-blue-400" />}
          </button>

          <AnimatePresence>
            {isContextOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="p-6 pt-0 text-zinc-300 text-base leading-relaxed border-t border-blue-500/10">
                  <div dangerouslySetInnerHTML={{ __html: question.context }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Hint Button */}
        {!showHint && !isCorrect && attempts < 2 && (
          <button
            onClick={() => setShowHint(true)}
            className="group flex items-center gap-3 text-yellow-500 hover:text-yellow-400 transition-colors w-full p-4 border border-dashed border-zinc-800 rounded-xl hover:bg-yellow-500/5"
          >
            <div className="p-2 bg-yellow-500/10 rounded-lg group-hover:bg-yellow-500/20 transition-colors">
              <Lightbulb size={20} />
            </div>
            <span className="font-medium">Preciso de uma dica estrutural</span>
          </button>
        )}

        {/* Hint Box */}
        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-yellow-500/5 border border-yellow-500/20 p-6 rounded-2xl overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 bg-yellow-500/10 rounded-lg shrink-0">
                  <Lightbulb className="text-yellow-500" size={24} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-yellow-500 uppercase tracking-wider mb-2">
                    Dica de Raciocínio
                  </h3>
                  <div
                    className="text-yellow-200/90 text-base leading-relaxed prose prose-invert prose-p:my-1 prose-strong:text-yellow-100"
                    dangerouslySetInnerHTML={{ __html: question.hint }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option) => {
            const isWrong = wrongOptions.includes(option.id);
            const isSelected = selectedOption === option.id;
            const isCorrectOption = option.correct;

            // If explanation is shown, highlight the correct answer
            const showResultState = showExplanation && isCorrectOption;

            return (
              <button
                key={option.id}
                onClick={() => !isCorrect && attempts < 2 && !isWrong && setSelectedOption(option.id)}
                disabled={isCorrect || attempts >= 2 || isWrong || showExplanation}
                className={cn(
                  "w-full p-5 rounded-2xl text-left border transition-all duration-300 flex items-center justify-between group relative overflow-hidden",
                  // Normal State
                  !isWrong && !isSelected && !showResultState && "bg-zinc-900 border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800 text-zinc-300",
                  // Selected State
                  isSelected && !showResultState && "bg-emerald-500/10 border-emerald-500 text-emerald-100 ring-1 ring-emerald-500/50",
                  // Wrong/Disabled State (Grayed out)
                  isWrong && "bg-zinc-900/30 border-zinc-900 text-zinc-700 opacity-50 cursor-not-allowed grayscale",
                  // Correct Answer Reveal
                  showResultState && "bg-emerald-500/20 border-emerald-500 text-emerald-100 shadow-[0_0_30px_rgba(16,185,129,0.1)]"
                )}
              >
                <span className="font-medium text-lg relative z-10">{option.text}</span>

                {/* Selection Indicator */}
                {isSelected && !showResultState && (
                  <div className="w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                )}

                {/* Correct Indicator */}
                {showResultState && (
                  <CheckCircle className="text-emerald-400 w-6 h-6" />
                )}

                {/* Wrong Indicator (fades out) */}
                {isWrong && (
                  <XCircle className="text-zinc-700 w-5 h-5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback & Actions */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "p-6 rounded-2xl border flex items-start gap-4 shadow-lg",
                getFeedbackColor()
              )}
            >
              {isCorrect ? <CheckCircle className="shrink-0 w-6 h-6 mt-1" /> : <AlertTriangle className="shrink-0 w-6 h-6 mt-1" />}
              <div>
                <p className="font-bold text-lg mb-1">{isCorrect ? "Resposta Correta" : "Atenção"}</p>
                <p className="text-base opacity-90">{feedback}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Explanation (Success or Failure) */}
        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500" />

              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="p-2 bg-zinc-800 rounded-lg">
                  <BookOpen className="text-emerald-400" size={24} />
                </div>
                Análise Detalhada
              </h3>

              <div
                className="prose prose-invert prose-lg max-w-none prose-p:text-zinc-300 prose-strong:text-white prose-headings:text-emerald-400"
                dangerouslySetInnerHTML={{ __html: question.explanation }}
              />

              <button
                onClick={() => onComplete(isCorrect || false, showHint, attempts)}
                className="mt-8 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 group"
              >
                <span>Próximo Desafio</span>
                <ArrowLeft className="rotate-180 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Verify Button */}
        {!showExplanation && attempts < 2 && (
          <button
            onClick={handleVerify}
            disabled={!selectedOption}
            className={cn(
              "w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg",
              selectedOption
                ? "bg-emerald-500 hover:bg-emerald-400 text-black shadow-emerald-500/20 transform active:scale-[0.99]"
                : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
            )}
          >
            Verificar Resposta
          </button>
        )}
      </main>
    </div>
  );
}
