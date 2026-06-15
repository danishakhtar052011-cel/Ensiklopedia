export type Category = 'biologi' | 'fisika' | 'kimia' | 'astronomi' | 'custom';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index (0-3)
  explanation: string;
  category: Category;
  difficulty: 'mudah' | 'sedang' | 'sulit';
}

export interface UserStats {
  xp: number;
  level: number;
  completedCount: number;
  correctAnswersCount: number;
  highScores: { [category: string]: number };
  streak: number;
  lastPlayedDate: string | null;
  unlockedBadges: string[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string; // name of lucide-react icon
  color: string; // tailwind color class
  condition: string;
}

export interface Flashcard {
  id: string;
  category: Category;
  title: string;
  front: string;
  back: string;
  scienceFact: string;
}

export interface CustomQuiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  createdAt: string;
}
