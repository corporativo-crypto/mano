export interface Option {
  id: string;
  text: string;
  correct?: boolean;
}

export interface Question {
  id: string;
  text: string;
  data?: string;
  context: string;
  hint: string;
  options: Option[];
  explanation: string;
}

export interface Phase {
  id: string;
  title: string;
  description: string;
  icon?: string;
  locked: boolean;
  questions: Question[];
}

export interface Subject {
  id: string;
  title: string;
  icon?: string;
  color?: string;
  phases: Phase[];
}

export interface Curriculum {
  metadata: {
    studentName: string;
    mentorName: string;
    welcomeMessage: string;
  };
  subjects: Subject[];
}

// 👇 Deixei exatamente igual ao que o seu useProgress espera!
export interface UserProgress {
  studentName?: string;
  onboardingCompleted: boolean;
  completedQuestions: string[];
  completedPhases?: string[]; // Opcional, pois o useProgress foca nas questões
  unlockedPhases: string[];
  attempts: Record<string, number>;
  almostCorrect?: string[]; // 👈 MÁGICA 1: Opcional, para não quebrar o gráfico
  scores?: Record<string, number>;
  stars?: Record<string, number>;
  xp: number;
  streak: number; // Ofensiva de dias
  lastStudyDate: string | null;
  activityLog?: Record<string, number>; // 👈 MÁGICA 2: Opcional, para salvar a tela branca do DashboardCharts!
  phaseCompletionTimes?: Record<string, number>;
}

export interface PhaseResult {
  accuracy: number;
  correct: number;
  incorrect: number;
  totalTime: number;
  passed: boolean;
}