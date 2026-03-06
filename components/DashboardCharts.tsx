import { useMemo } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip 
} from 'recharts';
import { UserProgress } from '../types';
import { motion } from 'framer-motion';

interface DashboardChartsProps {
  progress: UserProgress;
  totalQuestions: number;
}

const COLORS = ['#10b981', '#3f3f46']; // Emerald-500, Zinc-700

export function DashboardCharts({ progress, totalQuestions }: DashboardChartsProps) {
  const pieData = useMemo(() => [
    { name: 'Dominadas', value: progress.completedQuestions.length },
    { name: 'Restantes', value: totalQuestions - progress.completedQuestions.length },
  ], [progress.completedQuestions.length, totalQuestions]);

  const barData = useMemo(() => [
    { name: '1ª Tentativa', value: progress.completedQuestions.length - progress.almostCorrect.length },
    { name: 'Com Dicas', value: progress.almostCorrect.length },
  ], [progress.completedQuestions.length, progress.almostCorrect.length]);

  // Heatmap data (last 7 days)
  const heatmapData = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      days.push({
        date: dateStr,
        count: progress.activityLog[dateStr] || 0,
        dayName: d.toLocaleDateString('pt-BR', { weekday: 'short' }).slice(0, 3)
      });
    }
    return days;
  }, [progress.activityLog]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
      {/* Progress Pie Chart */}
      <div className="col-span-1 md:col-span-4 bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl flex flex-col items-center justify-center relative overflow-hidden">
        <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-4 absolute top-6 left-6">Progresso Global</h3>
        <div className="h-48 w-full mt-4 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-3xl font-bold text-white">{Math.round((progress.completedQuestions.length / totalQuestions) * 100)}%</span>
            <span className="text-xs text-zinc-500">Concluído</span>
          </div>
        </div>
      </div>

      {/* Accuracy Bar Chart */}
      <div className="col-span-1 md:col-span-4 bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl flex flex-col justify-center relative">
        <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-4 absolute top-6 left-6">Qualidade do Estudo</h3>
        <div className="h-48 w-full mt-8">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#71717a', fontSize: 10 }} 
                axisLine={false} 
                tickLine={false} 
              />
              <RechartsTooltip 
                contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                itemStyle={{ color: '#e4e4e7' }}
                cursor={{ fill: 'transparent' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#eab308'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Streak / Heatmap */}
      <div className="col-span-1 md:col-span-4 bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl flex flex-col relative">
        <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-4">Hábito de Estudo (7 Dias)</h3>
        
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="flex items-end gap-2 h-32 w-full justify-between px-2">
            {heatmapData.map((day, i) => (
              <div key={day.date} className="flex flex-col items-center gap-2 group">
                <div className="relative">
                    <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: Math.min(100, Math.max(10, day.count * 10)) + '%' }}
                        className={`w-8 rounded-lg ${day.count > 0 ? 'bg-emerald-500' : 'bg-zinc-800'} transition-colors group-hover:bg-emerald-400`}
                        style={{ minHeight: '8px', maxHeight: '100px' }}
                    />
                    {day.count > 0 && (
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-zinc-800">
                            {day.count} questões
                        </div>
                    )}
                </div>
                <span className={`text-[10px] font-mono uppercase ${day.date === new Date().toISOString().split('T')[0] ? 'text-white font-bold' : 'text-zinc-600'}`}>
                  {day.dayName}
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-6 flex items-center gap-2 bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800">
            <span className="text-emerald-500">🔥</span>
            <span className="text-sm text-zinc-300">
              Sequência atual: <strong className="text-white">{progress.streak} dias</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
