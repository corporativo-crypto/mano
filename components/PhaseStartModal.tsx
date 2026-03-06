
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Play, X } from 'lucide-react';

interface PhaseStartModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  introMessage?: string;
  onStart: () => void;
  onClose: () => void;
}

export function PhaseStartModal({ isOpen, title, description, introMessage, onStart, onClose }: PhaseStartModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="max-w-lg w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 p-32 bg-emerald-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          <div className="relative z-10">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 text-emerald-400">
              <BookOpen size={24} />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
            <p className="text-zinc-400 mb-6">{description}</p>

            {introMessage && (
              <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-4 mb-8">
                <div className="flex items-center gap-2 mb-2 text-emerald-400 font-bold text-sm uppercase tracking-wider">
                  <span>Dicas do Melo</span>
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed italic">
                  "{introMessage}"
                </p>
              </div>
            )}

            <button
              onClick={onStart}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-4 px-6 rounded-xl transition-all flex items-center justify-center gap-2 group"
            >
              <span>Começar Missão</span>
              <Play size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
