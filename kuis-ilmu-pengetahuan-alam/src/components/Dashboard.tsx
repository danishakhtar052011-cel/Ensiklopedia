import React from 'react';
import { motion } from 'motion/react';
import { BADGES } from '../data/scienceData';
import { UserStats, Badge } from '../types';
import * as LucideIcons from 'lucide-react';
import { 
  Award, 
  Dna, 
  Zap, 
  FlaskConical, 
  Globe, 
  BookOpen, 
  Atom, 
  Compass, 
  Calendar, 
  Activity, 
  Trophy,
  PenTool,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  onNavigate: (tab: 'home' | 'quiz' | 'flashcards' | 'sandbox' | 'creator') => void;
}

export default function Dashboard({ stats, onNavigate }: DashboardProps) {
  // Math level details
  const xpNeededForNextLevel = stats.level * 250;
  const progressPercent = Math.min(100, Math.round((stats.xp / xpNeededForNextLevel) * 100));

  // Determine which Lucide Icon component
  interface IconRendererProps {
    name: string;
    className?: string;
  }
  const IconSelector = ({ name, className }: IconRendererProps) => {
    const IconComponent = (LucideIcons as any)[name];
    if (IconComponent) return <IconComponent className={className} />;
    return <Award className={className} />;
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8" id="dashboard-system">
      
      {/* 1. HERO EXP GAMIFIED SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-gradient-to-br from-slate-900 to-indigo-950 border border-indigo-500/10 rounded-3xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between shadow-2xl">
          {/* Subtle starry background element */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
          <div className="absolute top-4 right-4 animate-pulse opacity-10">
            <Sparkles className="w-32 h-32 text-indigo-400" />
          </div>

          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Akademi Sains Nasional
            </div>
            
            <div className="space-y-1">
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Selamat Belajar, Peneliti!
              </h1>
              <p className="text-slate-300 text-sm max-w-md leading-relaxed">
                Asah wawasan sains melalui kuis interaktif, rangkuman kartu belajar cerdas, serta eksperimen simulasi fisis laboratorium.
              </p>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="relative z-10 mt-8 space-y-3 bg-slate-950/40 p-4 rounded-2xl border border-slate-850/60 backdrop-blur-md">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-400" /> LEVEL {stats.level}
              </span>
              <span className="font-mono font-extrabold text-slate-300">
                {stats.xp} / {xpNeededForNextLevel} XP
              </span>
            </div>

            <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
              <span>Progres Level</span>
              <span>{progressPercent}% Menuju Level {stats.level + 1}</span>
            </div>
          </div>
        </div>

        {/* 2. STATS QUICK GLANCE */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="p-2.5 bg-sky-500/10 text-sky-400 rounded-xl w-fit border border-sky-500/10">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider mt-4">Hari Beruntun</span>
              <span className="text-3xl font-mono font-extrabold text-white">{stats.streak}</span>
              <p className="text-[10px] text-slate-400 mt-1">Hari belajar aktif</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl w-fit border border-emerald-500/10">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider mt-4">Kuis Rampung</span>
              <span className="text-3xl font-mono font-extrabold text-white">{stats.completedCount}</span>
              <p className="text-[10px] text-slate-400 mt-1">Eksperimen selesai</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CORE MODULES LAUNCHER */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <span>Stasiun Pembelajaran Utama</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Practice Quizzes Card */}
          <button
            onClick={() => onNavigate('quiz')}
            className="flex flex-col text-left p-6 bg-slate-900 border border-slate-800 hover:border-violet-500/40 rounded-2xl transition-all duration-300 relative overflow-hidden group shadow-md"
          >
            <div className="p-3 bg-violet-500/10 text-violet-400 border border-violet-500/15 rounded-xl mb-4">
              <Atom className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
            </div>
            <h3 className="font-bold text-white text-sm group-hover:text-violet-400 transition-colors">Lab Pertanyaan</h3>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Mainkan ratusan soal terstruktur seputar biologi, gravitasi fisika, astronomi bintang planet.
            </p>
            <span className="text-[10px] font-bold text-violet-400 mt-4 uppercase flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Buka Lab <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Flashcards Card */}
          <button
            onClick={() => onNavigate('flashcards')}
            className="flex flex-col text-left p-6 bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl transition-all duration-300 relative overflow-hidden group shadow-md"
          >
            <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/15 rounded-xl mb-4">
              <BookOpen className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="font-bold text-white text-sm group-hover:text-amber-400 transition-colors">Kartu Hafalan</h3>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Pelajari konsep kimiawi, simbiosis ekosistem, serta kecepatan cahaya sebelum memulai kuis.
            </p>
            <span className="text-[10px] font-bold text-amber-400 mt-4 uppercase flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Buka Kartu <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Mini Labs Sandbox */}
          <button
            onClick={() => onNavigate('sandbox')}
            className="flex flex-col text-left p-6 bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl transition-all duration-300 relative overflow-hidden group shadow-md"
          >
            <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 rounded-xl mb-4">
              <Compass className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors">Laboratorium Mini</h3>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Setel suhu air, orbit lintasan planet, serta pompa karbon dioksida di media interaktif.
            </p>
            <span className="text-[10px] font-bold text-emerald-400 mt-4 uppercase flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Buka Lab <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Custom Quiz Maker */}
          <button
            onClick={() => onNavigate('creator')}
            className="flex flex-col text-left p-6 bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-2xl transition-all duration-300 relative overflow-hidden group shadow-md"
          >
            <div className="p-3 bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 rounded-xl mb-4">
              <PenTool className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="font-bold text-white text-sm group-hover:text-cyan-400 transition-colors">Kreasi Kuis</h3>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Gubah kuis ilmu alam versi karyamu sendiri untuk menguji wawasan keluarga atau kawan terdekat.
            </p>
            <span className="text-[10px] font-bold text-cyan-400 mt-4 uppercase flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Buka Perancang <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* 4. UNLOCKED BADGES / TROPHY ROSTER */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <span>Prestasi Penemu ({stats.unlockedBadges.length} / {BADGES.length})</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGES.map((badge) => {
            const isUnlocked = stats.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  isUnlocked 
                    ? 'bg-slate-905 border-slate-800' 
                    : 'bg-slate-950/20 border-slate-900/40 opacity-40 select-none'
                }`}
              >
                <div className={`p-2.5 rounded-lg bg-gradient-to-tr ${isUnlocked ? badge.color : 'from-slate-800 to-slate-900'} text-slate-100 shrink-0`}>
                  <IconSelector name={badge.icon} className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="font-bold text-xs text-white block leading-tight">{badge.title}</span>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-normal truncate">{badge.description}</p>
                  <span className="text-[8px] text-slate-500 block font-mono mt-1 uppercase">syarat: {badge.condition}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
