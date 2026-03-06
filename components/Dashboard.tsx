import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Subject, UserProgress } from '../types';
import { PhaseCard } from './PhaseCard';
import { LogOut, Trophy, Star, Lightbulb, Beaker, Atom, Zap, Microscope, ClipboardCheck } from 'lucide-react';
import { ConfirmModal } from './ConfirmModal';
import { DashboardCharts } from './DashboardCharts';

interface DashboardProps {
  subjects: Subject[];
  progress: UserProgress;
  onSelectPhase: (subjectId: string, phaseId: string) => void;
  onReset: () => void;
}

const DAILY_TIPS = [
  "Protocolo: Em cálculos de gases, a temperatura NUNCA fica em Celsius! Use Kelvin (K = ºC + 273).",
  "Atenção: O mol é apenas uma unidade de contagem: 6,02 x 10²³ partículas. Como uma dúzia de escala atômica!",
  "Análise: Oxidação é PERDER elétrons (NOX aumenta). Redução é GANHAR elétrons (NOX diminui).",
  "Equilíbrio: pH + pOH é sempre igual a 14 em condições padrão (25ºC).",
  "Ligação: Iônica envolve transferência de elétrons, Covalente foca no compartilhamento mútuo.",
  "Energia: Entalpia negativa (ΔH < 0) libera calor. Entalpia positiva (ΔH > 0) absorve energia do meio.",
  "Catálise: Catalisadores aumentam a velocidade, mas deixam o saldo final de energia (ΔH) intacto."
];

// Configuração do intervalo de descanso: 15 horas
const COOLDOWN_MS = 15 * 60 * 60 * 1000;

export function Dashboard({ subjects, progress, onSelectPhase, onReset }: DashboardProps) {
  // 🚨 CORREÇÃO AQUI: Interrogações adicionadas para evitar quebrar caso subjects esteja vazio na largada
  const [activeTab, setActiveTab] = useState<string>(subjects?.[0]?.id || "");
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Fallbacks de segurança para dados de progresso
  const completedPhases = (progress as any).completedPhases ?? [];
  const phaseCompletionTimes = (progress as any).phaseCompletionTimes ?? {};
  const completedQuestions = (progress as any).completedQuestions ?? [];

  const handleReset = () => {
    onReset();
    setShowResetConfirm(false);
  };

  // --- SISTEMA DE PATENTES QUÍMICAS EVOLUTIVO ---
  const currentXp = progress.xp || 0;
  let rank = "Elétron Livre";
  let rankColor = "text-zinc-400";
  let nextRank = "Substância Pura";
  let progressToNext = 0;
  let xpTarget = 300;

  if (currentXp >= 10000) {
    rank = "Nobel da Química"; rankColor = "text-amber-400"; nextRank = "Nível Máximo"; progressToNext = 100; xpTarget = 10000;
  } else if (currentXp >= 5000) {
    rank = "Mestra da Tabela"; rankColor = "text-purple-400"; nextRank = "Nobel da Química"; progressToNext = ((currentXp - 5000) / 5000) * 100; xpTarget = 10000;
  } else if (currentXp >= 2500) {
    rank = "Engenheira de Reações"; rankColor = "text-emerald-400"; nextRank = "Mestra da Tabela"; progressToNext = ((currentXp - 2500) / 2500) * 100; xpTarget = 5000;
  } else if (currentXp >= 1000) {
    rank = "Catalisadora de Elite"; rankColor = "text-cyan-400"; nextRank = "Engenheira de Reações"; progressToNext = ((currentXp - 1000) / 1500) * 100; xpTarget = 2500;
  } else if (currentXp >= 300) {
    rank = "Substância Pura"; rankColor = "text-blue-400"; nextRank = "Catalisadora de Elite"; progressToNext = ((currentXp - 300) / 700) * 100; xpTarget = 1000;
  } else {
    progressToNext = (currentXp / 300) * 100; xpTarget = 300;
  }

  const totalQuestionsInApp = useMemo(() => {
    // 🚨 CORREÇÃO AQUI: Proteção extra nas contas matemáticas do dashboard
    if (!subjects || !Array.isArray(subjects)) return 0;
    return subjects.reduce((acc, sub) => acc + (sub.phases?.reduce((pAcc, p) => pAcc + (p.questions?.length || 0), 0) || 0), 0);
  }, [subjects]);

  const dailyTip = useMemo(() => {
    const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return DAILY_TIPS[dayOfYear % DAILY_TIPS.length];
  }, []);

  // 🚨 CORREÇÃO MÁSTER: Prevenção da Tela Branca. Se estiver vazio, mostra a tela de carregamento!
  if (!subjects || subjects.length === 0) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-emerald-500">
         <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-emerald-500 mb-4"></div>
         <p className="font-bold text-xl uppercase tracking-widest">Iniciando Laboratório...</p>
      </div>
    );
  }

  const currentSubject = subjects.find(s => s.id === activeTab) || subjects[0];

  return (
    <div className="min-h-screen bg-black text-white pb-20 font-sans selection:bg-emerald-500/30">
      <ConfirmModal
        isOpen={showResetConfirm}
        title="Reiniciar Laboratório?"
        message="Atenção, Aninha! Isso apagará todos os seus registros de pesquisa e XP. Deseja prosseguir?"
        onConfirm={handleReset}
        onCancel={() => setShowResetConfirm(false)}
      />

      {/* Header Profissional */}
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Microscope className="text-white" size={24} />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight leading-none text-white">Lab MedQuest</h1>
              <p className="text-[10px] text-zinc-500 font-mono mt-1.5 uppercase tracking-widest">Estudante: Ana Júlia • Medicina 2026</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Patente Atual</span>
              <div className="flex items-center gap-2">
                <Trophy size={14} className={rankColor} />
                <span className={`font-black text-sm uppercase ${rankColor}`}>{rank}</span>
              </div>
            </div>
            <button onClick={() => setShowResetConfirm(true)} className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-red-400 hover:border-red-500/30 transition-all group">
              <LogOut size={18} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Banner de Log Diário */}
        <div className="mb-10 bg-zinc-900/50 border border-emerald-500/10 p-5 rounded-3xl flex items-start gap-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
            <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 shrink-0 shadow-inner">
                <Lightbulb size={24} />
            </div>
            <div>
                <h3 className="text-xs font-black text-emerald-500 uppercase mb-1 tracking-widest">Log de Pesquisa Diário para Aninha</h3>
                <p className="text-zinc-300 text-sm font-medium italic leading-relaxed">"{dailyTip}"</p>
            </div>
        </div>

        {/* Painel de Status Químico */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="md:col-span-2 bg-zinc-900 border border-zinc-800 p-8 rounded-[2rem] relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-40 bg-emerald-500/5 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Atom className="text-emerald-500" size={18} />
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Estágio Molecular</span>
              </div>
              <h2 className="text-5xl font-black mb-2 text-white italic">{rank}</h2>
              <div className="flex items-center gap-4 mb-6">
                <p className="text-zinc-400 text-xs font-mono">Próxima meta: <span className="text-white">{nextRank}</span></p>
                <div className="h-1 w-1 bg-zinc-700 rounded-full" />
                <p className="text-zinc-400 text-xs font-mono"><span className="text-emerald-400 font-bold">{currentXp}</span> Mol/XP totais</p>
              </div>
              <div className="relative">
                <div className="w-full bg-zinc-800 h-2.5 rounded-full overflow-hidden border border-white/5 p-[2px]">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${progressToNext}%` }} 
                    className="h-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-500 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.3)]" 
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-[2rem] flex flex-col justify-between items-center text-center">
             <div className="p-4 bg-zinc-800/50 rounded-2xl mb-4 border border-white/5 shadow-xl">
               <ClipboardCheck size={32} className="text-cyan-400" />
             </div>
             <div>
               <p className="text-3xl font-black text-white">{completedPhases.length}</p>
               <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-1">Reações Concluídas</p>
             </div>
             <div className="w-full h-px bg-zinc-800 my-4" />
             <div className="flex gap-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-emerald-400">{completedQuestions.length}</p>
                  <p className="text-[8px] font-bold text-zinc-600 uppercase">Acertos</p>
                </div>
                <div className="w-px h-8 bg-zinc-800" />
                <div className="text-center">
                  <p className="text-lg font-bold text-zinc-400">{totalQuestionsInApp}</p>
                  <p className="text-[8px] font-bold text-zinc-600 uppercase">Total</p>
                </div>
             </div>
          </div>
        </div>

        <DashboardCharts progress={progress} totalQuestions={totalQuestionsInApp} />

        {/* Seletor de Áreas da Química */}
        <div className="flex gap-3 mb-10 overflow-x-auto pb-4 scrollbar-hide">
          {subjects.map((s) => (
            <button 
              key={s.id} 
              onClick={() => setActiveTab(s.id)} 
              className={`px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-tighter transition-all whitespace-nowrap border-2 ${
                activeTab === s.id 
                  ? 'bg-emerald-500 border-emerald-400 text-black shadow-lg shadow-emerald-500/20 scale-105' 
                  : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Grade de Missões */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentSubject.phases.map((phase, index) => {
            const isAlwaysOpen = index < 2; 
            const prevPhase = index > 0 ? currentSubject.phases[index-1] : null;
            const hasCompletedPrev = prevPhase ? completedPhases.includes(prevPhase.id) : true;
            
            const completionTime = phaseCompletionTimes[prevPhase?.id || ''] || 0;
            const isCooldownOver = completionTime === 0 || (Date.now() - completionTime) >= COOLDOWN_MS;

            let isLocked = false;
            let availableAt: number | undefined = undefined;

            if (!isAlwaysOpen) {
              if (!hasCompletedPrev) {
                isLocked = true;
              } else if (!isCooldownOver) {
                isLocked = true;
                availableAt = completionTime + COOLDOWN_MS;
              }
            }

            const phaseQuestions = phase.questions.map(q => q.id);
            const completedCount = phaseQuestions.filter(id => completedQuestions.includes(id)).length;

            return (
              <PhaseCard
                key={phase.id}
                phase={phase}
                subjectIcon={currentSubject.icon}
                isLocked={isLocked}
                availableAt={availableAt}
                completedCount={completedCount}
                totalCount={phase.questions.length}
                onSelect={(id) => onSelectPhase(currentSubject.id, id)}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}