import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Microscope, CheckCircle2, Zap, ShieldCheck, Beaker, Star } from 'lucide-react';

interface OnboardingProps {
  onComplete: (name: string) => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState<'loading' | 'message'>('loading');
  const [loadingProgress, setLoadingProgress] = useState(0);

  // FASE 1: Carregamento Técnico do Laboratório
  useEffect(() => {
    if (step === 'loading') {
      const interval = setInterval(() => {
        setLoadingProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep('message'), 800);
            return 100;
          }
          return prev + 1;
        });
      }, 40); // Velocidade do carregamento
      return () => clearInterval(interval);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 z-[500] bg-black flex items-center justify-center p-6 font-sans">
      {/* Efeito de iluminação de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-zinc-950 border border-white/10 rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {step === 'loading' ? (
            <motion.div
              key="loading-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              <div className="space-y-3 text-center">
                <div className="inline-flex p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 mb-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  >
                    <Beaker className="w-8 h-8 text-emerald-400" />
                  </motion.div>
                </div>
                <h2 className="text-2xl font-black text-white italic tracking-tight uppercase">
                  A Iniciar Laboratório
                </h2>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.3em]">Preparado pelo Melo</p>
              </div>

              <div className="space-y-6">
                <div className="relative h-2 bg-zinc-900 rounded-full overflow-hidden border border-white/5 p-[1px]">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 rounded-full"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>

                <div className="space-y-3">
                  {[
                    { t: "A organizar banco de questões do ENEM...", p: 25 },
                    { t: "A calibrar reagentes químicos...", p: 55 },
                    { t: "A configurar sistema de evolução...", p: 85 },
                    { t: "Quase pronto, Aninha...", p: 100 }
                  ].map((msg, i) => (
                    <div 
                      key={i} 
                      className={`flex items-center gap-3 text-[10px] font-mono transition-all duration-500 ${
                        loadingProgress >= msg.p ? 'opacity-100' : 'opacity-20'
                      }`}
                    >
                      <CheckCircle2 size={12} className={loadingProgress >= msg.p ? 'text-emerald-500' : 'text-zinc-800'} />
                      <span className="text-zinc-400">{msg.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="message-screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8 text-center"
            >
              <div className="relative inline-block">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="p-6 bg-emerald-500/10 rounded-full border border-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.15)]"
                >
                  <Heart className="w-12 h-12 text-emerald-400 fill-emerald-400/20" />
                </motion.div>
                <motion.div
                  className="absolute -top-2 -right-2 text-yellow-400"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                >
                  <Star size={24} fill="currentColor" />
                </motion.div>
              </div>

              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-3xl font-black text-white tracking-tight leading-none italic">Olá, Aninha!</h2>
                  <p className="text-emerald-500 font-black text-[10px] uppercase tracking-[0.4em]">Futura Médica</p>
                </div>
                
                <div className="bg-zinc-900/80 p-7 rounded-[2rem] border border-white/5 text-left space-y-5 shadow-inner relative">
                  <div className="absolute top-0 right-8 transform -translate-y-1/2">
                    <div className="bg-emerald-500 text-black text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter shadow-lg shadow-emerald-500/20">
                      Mensagem do Melo
                    </div>
                  </div>
                  
                  <p className="text-sm text-zinc-300 leading-relaxed font-medium">
                    "Fiz este projeto com todo o meu carinho para te ajudar a aprofundar os teus estudos e realizares o teu sonho. Preparei questões reais que podem estar no teu <span className="text-white font-bold underline decoration-emerald-500 underline-offset-4">ENEM</span>."
                  </p>
                  
                  <p className="text-sm text-zinc-300 leading-relaxed font-medium">
                    "Lembra-te: o conhecimento precisa de tempo. Algumas fases só abrem após <span className="text-orange-400 font-black italic">15 horas</span>, para o teu cérebro descansar e fixar tudo."
                  </p>

                  <p className="text-sm text-emerald-400 leading-relaxed font-bold italic text-center pt-2">
                    "Boa sorte na tua jornada, Aninha. Que Papai do Céu te abençoe sempre!"
                  </p>
                  
                  <div className="flex items-center justify-center gap-3 pt-4 text-zinc-500 font-black text-[10px] uppercase tracking-widest border-t border-white/5">
                     <ShieldCheck size={16} className="text-emerald-500" />
                     Bons estudos, minha Dra!
                  </div>
                </div>
              </div>

              <button
                onClick={() => onComplete("Aninha")}
                className="group w-full py-5 rounded-[2rem] bg-white text-black font-black text-xs uppercase tracking-[0.3em] hover:bg-emerald-400 hover:scale-[1.02] transition-all active:scale-95 shadow-2xl flex items-center justify-center gap-2"
              >
                <span>Entrar no Laboratório</span>
                <Zap size={14} className="group-hover:fill-current" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}