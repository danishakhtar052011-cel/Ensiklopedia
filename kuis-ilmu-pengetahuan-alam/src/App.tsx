import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserStats, CustomQuiz, QuizQuestion } from './types';
import Dashboard from './components/Dashboard';
import PracticeQuiz from './components/PracticeQuiz';
import FlashcardsView from './components/FlashcardsView';
import ScienceSandbox from './components/ScienceSandbox';
import CustomQuizMaker from './components/CustomQuizMaker';
import { 
  Atom, 
  FlaskConical, 
  Dna, 
  BookOpen, 
  PenTool, 
  Compass, 
  Sparkles, 
  Trophy, 
  Flame,
  Home,
  Menu,
  X
} from 'lucide-react';

const LOCAL_STORAGE_STATS_KEY = 'sains_kita_user_stats';
const LOCAL_STORAGE_QUIZZES_KEY = 'sains_kita_custom_quizzes';

const DEFAULT_STATS: UserStats = {
  xp: 0,
  level: 1,
  completedCount: 0,
  correctAnswersCount: 0,
  highScores: {},
  streak: 1,
  lastPlayedDate: null,
  unlockedBadges: []
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'quiz' | 'flashcards' | 'sandbox' | 'creator'>('home');
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [customQuizzes, setCustomQuizzes] = useState<CustomQuiz[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Load state on mount
  useEffect(() => {
    const savedStats = localStorage.getItem(LOCAL_STORAGE_STATS_KEY);
    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (e) {
        console.error('Error parsing stats', e);
      }
    }

    const savedQuizzes = localStorage.getItem(LOCAL_STORAGE_QUIZZES_KEY);
    if (savedQuizzes) {
      try {
        setCustomQuizzes(JSON.parse(savedQuizzes));
      } catch (e) {
        console.error('Error parsing quizzes', e);
      }
    }

    // Daily streak assertion
    const today = new Date().toDateString();
    let updatedStats: UserStats | null = null;

    setStats(prev => {
      if (prev.lastPlayedDate && prev.lastPlayedDate !== today) {
        const last = new Date(prev.lastPlayedDate);
        const diffTime = Math.abs(new Date().getTime() - last.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        let newStreak = prev.streak;
        if (diffDays === 1) {
          newStreak += 1;
        } else if (diffDays > 1) {
          newStreak = 1;
        }
        
        updatedStats = {
          ...prev,
          streak: newStreak,
          lastPlayedDate: today
        };
        return updatedStats;
      } else if (!prev.lastPlayedDate) {
        updatedStats = {
          ...prev,
          lastPlayedDate: today
        };
        return updatedStats;
      }
      return prev;
    });

    if (updatedStats) {
      localStorage.setItem(LOCAL_STORAGE_STATS_KEY, JSON.stringify(updatedStats));
    }
  }, []);

  const saveStatsToStorage = (updated: UserStats) => {
    setStats(updated);
    localStorage.setItem(LOCAL_STORAGE_STATS_KEY, JSON.stringify(updated));
  };

  // 1. Logic: Active Sandbox opened - trigger Sandbox Badge
  const handleSandboxExplore = () => {
    const badgeId = 'badge_sandbox_explorer';
    if (!stats.unlockedBadges.includes(badgeId)) {
      const updatedBadges = [...stats.unlockedBadges, badgeId];
      const updated = {
        ...stats,
        unlockedBadges: updatedBadges,
        xp: stats.xp + 50 // bonus explorer
      };
      saveStatsToStorage(updated);
    }
  };

  // 2. Logic: Study Flashcards Complete assertion
  const handleLearnComplete = () => {
    // optional bonus when reading all cards
  };

  // 3. Logic: Custom Quiz Created - trigger Creator Badge
  const handleQuizCreated = (newQuiz: CustomQuiz) => {
    const updatedQuizzes = [...customQuizzes, newQuiz];
    setCustomQuizzes(updatedQuizzes);
    localStorage.setItem(LOCAL_STORAGE_QUIZZES_KEY, JSON.stringify(updatedQuizzes));

    const badgeId = 'badge_custom_creator';
    if (!stats.unlockedBadges.includes(badgeId)) {
      const updatedBadges = [...stats.unlockedBadges, badgeId];
      const updated = {
        ...stats,
        unlockedBadges: updatedBadges,
        xp: stats.xp + 100 // creator bonus XP
      };
      
      // Assertion for level up
      const xpNeeded = updated.level * 250;
      if (updated.xp >= xpNeeded) {
        updated.xp -= xpNeeded;
        updated.level += 1;
      }

      saveStatsToStorage(updated);
    }
  };

  const handleDeleteQuiz = (id: string) => {
    const updated = customQuizzes.filter(q => q.id !== id);
    setCustomQuizzes(updated);
    localStorage.setItem(LOCAL_STORAGE_QUIZZES_KEY, JSON.stringify(updated));
  };

  // 4. Logic: Practice Quiz completed
  const handleQuizComplete = (score: number, correctAnswers: number, category: string) => {
    const today = new Date().toDateString();
    
    // XP growth calculations
    const gainedXp = correctAnswers * 15;
    let newXp = stats.xp + gainedXp;
    let newLevel = stats.level;
    
    const xpNeededForLevel = newLevel * 250;
    if (newXp >= xpNeededForLevel) {
      newXp -= xpNeededForLevel;
      newLevel += 1;
    }

    // High Score tracking
    const updatedHighScores = { ...stats.highScores };
    const currentHighScore = updatedHighScores[category] || 0;
    if (score > currentHighScore) {
      updatedHighScores[category] = score;
    }

    // Badge triggers
    const newlyUnlockedBadges = [...stats.unlockedBadges];
    
    // First quiz badge
    if (!newlyUnlockedBadges.includes('badge_first_quiz')) {
      newlyUnlockedBadges.push('badge_first_quiz');
    }

    // Perfect Score badge
    if (score === 100 && !newlyUnlockedBadges.includes('badge_perfect_score')) {
      newlyUnlockedBadges.push('badge_perfect_score');
    }

    // Category master badges (100% correct answers)
    if (score === 100) {
      if (category === 'biologi' && !newlyUnlockedBadges.includes('badge_biology_master')) {
        newlyUnlockedBadges.push('badge_biology_master');
      }
      if (category === 'fisika' && !newlyUnlockedBadges.includes('badge_physics_master')) {
        newlyUnlockedBadges.push('badge_physics_master');
      }
      if (category === 'kimia' && !newlyUnlockedBadges.includes('badge_chemistry_master')) {
        newlyUnlockedBadges.push('badge_chemistry_master');
      }
      if (category === 'astronomi' && !newlyUnlockedBadges.includes('badge_astronomy_master')) {
        newlyUnlockedBadges.push('badge_astronomy_master');
      }
    }

    const updated: UserStats = {
      ...stats,
      xp: newXp,
      level: newLevel,
      completedCount: stats.completedCount + 1,
      correctAnswersCount: stats.correctAnswersCount + correctAnswers,
      highScores: updatedHighScores,
      lastPlayedDate: today,
      unlockedBadges: newlyUnlockedBadges
    };

    saveStatsToStorage(updated);
  };

  const navItems = [
    { id: 'home' as const, label: 'Beranda', icon: Home },
    { id: 'quiz' as const, label: 'Kuis Latihan', icon: Atom },
    { id: 'flashcards' as const, label: 'Flashcards', icon: BookOpen },
    { id: 'sandbox' as const, label: 'Modul Lab', icon: Compass },
    { id: 'creator' as const, label: 'Kreasi Kuis', icon: PenTool },
  ];

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  // Flat structured list of questions from all custom quizzes to feed to PracticeQuiz
  const allCustomQuestions: QuizQuestion[] = customQuizzes.flatMap(q => q.questions);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col justify-between" id="applet-core">
      
      {/* GLOBAL TOP HEADER */}
      <header className="bg-slate-900/80 border-b border-slate-850 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          
          <button 
            onClick={() => handleTabChange('home')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="p-2 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-xl text-white">
              <Atom className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
            </div>
            <div>
              <span className="font-extrabold text-sm text-white tracking-tight uppercase block leading-none">Ruang Sains</span>
              <span className="text-[9px] text-slate-400 font-mono">EDUKASI ALAM INTERAKTIF</span>
            </div>
          </button>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* USER GAMIFIED METRICS OVERLAY */}
          <div className="flex items-center gap-4">
            {/* XP and Level badge */}
            <div className="flex items-center gap-1.5 bg-slate-950 py-1.5 px-3 rounded-full border border-slate-850">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span className="text-[10px] uppercase font-bold text-slate-400">LV.{stats.level}</span>
            </div>

            {/* Streak */}
            <div className="flex items-center gap-1.5 bg-slate-950 py-1.5 px-3 rounded-full border border-slate-850">
              <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
              <span className="text-[10px] font-mono font-extrabold text-slate-300">{stats.streak}</span>
            </div>

            {/* Mobile Burger Menu trigger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-450 hover:text-white bg-slate-950 border border-slate-850/60 rounded-xl"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAIL DOWN NAVIGATION DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabChange(item.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-slate-850 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-slate-950/40'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE WORKSPACE / ACTIVE ROUTE VIEW CANVAS */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home" 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <Dashboard stats={stats} onNavigate={handleTabChange} />
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div 
              key="quiz" 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <PracticeQuiz 
                customQuizzes={allCustomQuestions} 
                onQuizComplete={handleQuizComplete}
                onGoHome={() => handleTabChange('home')}
              />
            </motion.div>
          )}

          {activeTab === 'flashcards' && (
            <motion.div 
              key="flashcards" 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <FlashcardsView onLearnComplete={handleLearnComplete} />
            </motion.div>
          )}

          {activeTab === 'sandbox' && (
            <motion.div 
              key="sandbox" 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <ScienceSandbox onExplore={handleSandboxExplore} />
            </motion.div>
          )}

          {activeTab === 'creator' && (
            <motion.div 
              key="creator" 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <CustomQuizMaker 
                onQuizCreated={handleQuizCreated}
                createdQuizzes={customQuizzes}
                onDeleteQuiz={handleDeleteQuiz}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* PLATFORM SECURE FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 mt-12 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>&copy; {new Date().getFullYear()} Kuis Ilmu Pengetahuan Alam. Hak Cipta Dilindungi.</span>
          <span className="flex items-center gap-1 text-[10px] text-slate-600">
            MINI_LAB_STABLE // SECURE_OFFLINE_LOCALSTATE
          </span>
        </div>
      </footer>

    </div>
  );
}
