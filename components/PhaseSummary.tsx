import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, AlertCircle, ArrowLeft, RotateCcw } from 'lucide-react';
import { Question } from '../types';

interface PhaseSummaryProps {
  title: string;
  questions: Question[];
  completedQuestions: string[];
  attempts: Record<string, number>;
  onBack: () => void;
  onRetry: () => void;
}

export function PhaseSummary({ 
  title, 
  questions, 
  completedQuestions, 
  attempts, 
  onBack, 
  onRetry 
}: PhaseSummaryProps) {
  const total = questions.length;
  
  // Acertou de primeira (apenas 1 tentativa)
  const correctFirstTry = questions.filter(q => completedQuestions.includes(q.id) && attempts[q.id] === 1).length;
  
  // Acertou, mas precisou de ajuda/mais tentativas
  const correctWithRetries = questions.filter(q => completedQuestions.includes(q.id) && attempts[q.id] > 1).length;
  
  // Cálculo da nota (Baseado nos acertos totais para ser justo, ou você pode mudar para correctFirstTry se quiser ser super rígido)
  const totalCorrect = correctFirstTry + correctWithRetries;
  const score = total > 0 ? Math.round((totalCorrect / total) * 100) : 0;

  // Os 8 Níveis de Feedback Super Personalizados para a Ana!
  const getFeedbackMessage = (acc: number) => {
    if (acc === 100) {
      return {
        title: "🏆 Prêmio Nobel da Química, Aninha!",
        text: "Você gabaritou tudo! O seu cérebro está fazendo sinapses perfeitas e nenhum reagente sobrou. É esse nível de excelência que a Medicina exige. Orgulho define!",
        color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-500/30"
      };
    } else if (acc >= 90) {
      return {
        title: "🌟 Brilhante, Ana!",
        text: "Uma nota absurda! Faltou só um detalhezinho microscópico para o 100%, mas a sua lógica estequiométrica está afiadíssima. Continue nesse ritmo que a aprovação é certa.",
        color: "text-teal-400", bg: "bg-teal-400/10", border: "border-teal-500/30"
      };
    } else if (acc >= 80) {
      return {
        title: "🔥 Reação Fortemente Exotérmica!",
        text: "Muito bem, Aninha! Você liberou muita energia e acertou a grande maioria. Analise onde você precisou de dicas na lista abaixo para blindar seu conhecimento e fechar o conteúdo.",
        color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-500/30"
      };
    } else if (acc >= 70) {
      return {
        title: "⚖️ Aprovada no Limite, Ana!",
        text: "Ufa! Atingimos a energia de ativação necessária para passar. A reação aconteceu, mas a mistura ainda está um pouco turva. Dê uma lida atenta nas questões que exigiram mais tentativas!",
        color: "text-indigo-400", bg: "bg-indigo-400/10", border: "border-indigo-500/30"
      };
    } else if (acc >= 60) {
      return {
        title: "⚠️ Quase lá, Aninha...",
        text: "Faltou só um pouquinho de reagente para a aprovação. Você está no caminho certo, mas algumas pegadinhas te derrubaram. Veja a análise das questões abaixo e tente de novo!",
        color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-500/30"
      };
    } else if (acc >= 40) {
      return {
        title: "🧪 Mistura Instável, Ana!",
        text: "A reação saiu do controle e o rendimento foi baixo. Alguns conceitos base estão faltando. Mas calma, cientista não desiste! Leia o meu feedback em cada questão que você errou e tente novamente.",
        color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-500/30"
      };
    } else if (acc > 0) {
      return {
        title: "💥 BUM! Explodiu o Laboratório, Aninha!",
        text: "Acontece nas melhores famílias! A sua energia de ativação não foi suficiente dessa vez. Respire fundo, não se desespere. Olhe os erros, entenda o 'porquê' com as dicas e volte mais forte.",
        color: "text-red-400", bg: "bg-red-400/10", border: "border-red-500/30"
      };
    } else {
      return {
        title: "🥶 Zero Absoluto (-273 ºC)",
        text: "As moléculas pararam completamente, Ana! Parece que esse assunto ainda é um mistério total. Não tem problema! Comece do zero, leia as dicas passo a passo e vamos reconstruir essa base térmica!",
        color: "text-zinc-400", bg: "bg-zinc-400/10", border: "border-zinc-500/30"
      };
    }
  };

  const feedback = getFeedbackMessage(score);

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-6 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-8 shadow-2xl"
      >
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-white mb-2">Resumo da Missão</h2>
          <p className="text-zinc-400">{title}</p>
        </div>

        {/* CAIXA DE FEEDBACK PERSONALIZADO DA ANA */}
        <div className={`mb-8 p-5 rounded-2xl border text-left transition-all ${feedback.bg} ${feedback.border}`}>
          <h3 className={`text-xl font-bold mb-2 flex items-center gap-2 ${feedback.color}`}>
            {feedback.title}
          </h3>
          <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
            {feedback.text}
          </p>
        </div>

        {/* ESTATÍSTICAS */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8">
          <div className="bg-zinc-800/50 rounded-2xl p-4 text-center border border-zinc-700/30">
            <div className="text-3xl font-bold text-emerald-400 mb-1">{score}%</div>
            <div className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-wider font-bold">Precisão</div>
          </div>
          <div className="bg-zinc-800/50 rounded-2xl p-4 text-center border border-zinc-700/30">
            <div className="text-3xl font-bold text-white mb-1">{correctFirstTry}</div>
            <div className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-wider font-bold">De Primeira</div>
          </div>
          <div className="bg-zinc-800/50 rounded-2xl p-4 text-center border border-zinc-700/30">
            <div className="text-3xl font-bold text-yellow-400 mb-1">{correctWithRetries}</div>
            <div className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-wider font-bold">Com Ajuda</div>
          </div>
        </div>

        {/* LISTA DETALHADA DAS QUESTÕES */}
        <div className="space-y-3 mb-8 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
          <h4 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-2">Análise Questão por Questão:</h4>
          {questions.map((q, index) => {
            const isCorrect = completedQuestions.includes(q.id);
            const attemptCount = attempts[q.id] || 0;
            const isFirstTry = isCorrect && attemptCount === 1;

            return (
              <div key={q.id} className="flex items-center justify-between p-3 bg-zinc-800/30 rounded-xl border border-zinc-800">
                <div className="flex items-center gap-3 overflow-hidden mr-3">
                  <span className="text-zinc-500 font-mono text-sm min-w-[24px]">#{index + 1}</span>
                  <span className="text-sm text-zinc-300 truncate" dangerouslySetInnerHTML={{ __html: q.text }} />
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {isFirstTry ? (
                    <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold bg-emerald-400/10 px-2 py-1 rounded-md">
                      <CheckCircle2 size={14} /> Perfeito
                    </span>
                  ) : isCorrect ? (
                    <span className="flex items-center gap-1 text-yellow-400 text-xs font-bold bg-yellow-400/10 px-2 py-1 rounded-md">
                      <AlertCircle size={14} /> {attemptCount} tentat.
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-red-400 text-xs font-bold bg-red-400/10 px-2 py-1 rounded-md">
                      <XCircle size={14} /> Errou
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTÕES DE AÇÃO */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={onRetry}
            className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw size={18} />
            <span>Refazer Missão</span>
          </button>
          <button
            onClick={onBack}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft size={18} />
            <span>Voltar ao Painel</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}