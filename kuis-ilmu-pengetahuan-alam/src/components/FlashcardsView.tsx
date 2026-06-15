import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FLASHCARDS } from '../data/scienceData';
import { Category, Flashcard } from '../types';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCw, 
  HelpCircle, 
  BookOpen, 
  Award,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface FlashcardsViewProps {
  onLearnComplete: () => void;
}

export default function FlashcardsView({ onLearnComplete }: FlashcardsViewProps) {
  const [activeCategory, setActiveCategory] = useState<Category | 'semua'>('semua');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedCards, setReviewedCards] = useState<string[]>([]);

  // Filter flashcards based on category
  const filteredCards = activeCategory === 'semua'
    ? FLASHCARDS
    : FLASHCARDS.filter(card => card.category === activeCategory);

  const currentCard = filteredCards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (currentCard && !reviewedCards.includes(currentCard.id)) {
      const updated = [...reviewedCards, currentCard.id];
      setReviewedCards(updated);
      if (updated.length === FLASHCARDS.length) {
        onLearnComplete();
      }
    }
  };

  const handleCategoryChange = (cat: Category | 'semua') => {
    setActiveCategory(cat);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const getCategoryTheme = (cat: Category) => {
    switch (cat) {
      case 'biologi': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'fisika': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'kimia': return 'text-pink-400 bg-pink-500/10 border-pink-500/20';
      case 'astronomi': return 'text-sky-400 bg-sky-500/10 border-sky-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6" id="flashcards-wrapper">
      {/* Upper header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
              <BookOpen className="w-3.5 h-3.5" /> Kartu Belajar (Flashcards)
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Kamus Mini & Pintar Sains</h2>
            <p className="text-slate-400 text-sm mt-1 max-w-lg">
              Pelajari konsep krusial Ilmu Pengetahuan Alam dengan simulasi tebak-jawaban fisik sebelum memulai kuis.
            </p>
          </div>

          {/* Progress learning widget */}
          <div className="bg-slate-950 px-4 py-3 rounded-2xl border border-slate-850 self-start md:self-auto flex items-center gap-3">
            <div className="text-left">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Progres Kartu</span>
              <span className="text-sm font-mono font-extrabold text-white">
                {reviewedCards.length} / {FLASHCARDS.length}
              </span>
            </div>
            <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-500 rounded-full transition-all duration-300"
                style={{ width: `${(reviewedCards.length / FLASHCARDS.length) * 100}%` }}
              />
            </div>
            {reviewedCards.length === FLASHCARDS.length && (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 animate-pulse" />
            )}
          </div>
        </div>

        {/* Filter categories tabs */}
        <div className="flex flex-wrap gap-2 mt-6 border-t border-slate-800/60 pt-4">
          {(['semua', 'biologi', 'fisika', 'kimia', 'astronomi'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border ${
                activeCategory === cat
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-lg shadow-amber-500/10'
                  : 'bg-slate-950 text-slate-400 border-slate-850 hover:text-white hover:border-slate-800'
              }`}
            >
              {cat === 'semua' ? 'Semua Bidang' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive flipping flashcard */}
      {filteredCards.length > 0 ? (
        <div className="flex flex-col items-center gap-6">
          <div 
            onClick={handleFlip}
            className="w-full max-w-[480px] h-[340px] cursor-pointer group [perspective:1000px]"
            id="interactive-flip-card-click"
          >
            <div 
              className={`relative w-full h-full duration-700 [transform-style:preserve-3d] transition-all flex items-center justify-center ${
                isFlipped ? '[transform:rotateY(180deg)]' : ''
              }`}
            >
              {/* FRONT OF THE CARD */}
              <div className="absolute inset-0 h-full w-full rounded-3xl bg-slate-900 border-2 border-slate-800 shadow-2xl p-8 flex flex-col justify-between [backface-visibility:hidden] hover:border-amber-500/40 transition-colors">
                <div className="flex justify-between items-center w-full">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${getCategoryTheme(currentCard.category)}`}>
                    {currentCard.category}
                  </span>
                  <HelpCircle className="w-5 h-5 text-slate-500 group-hover:text-amber-500 transition-colors" />
                </div>

                <div className="text-center space-y-4">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-500 block">Pertanyaan Konsep</span>
                  <p className="text-white text-lg md:text-xl font-bold leading-relaxed tracking-tight px-2">
                    "{currentCard.front}"
                  </p>
                </div>

                <div className="flex justify-center items-center gap-2 text-xs text-slate-400 bg-slate-950/60 py-2.5 px-4 rounded-xl border border-slate-850 self-center">
                  <RotateCw className="w-4 h-4 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Klik untuk Menyingkap Jawaban</span>
                </div>
              </div>

              {/* BACK OF THE CARD */}
              <div className="absolute inset-0 h-full w-full rounded-3xl bg-slate-900 border-2 border-amber-500/40 shadow-2xl p-8 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <div className="flex justify-between items-center w-full">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${getCategoryTheme(currentCard.category)}`}>
                    {currentCard.category}
                  </span>
                  <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-500 text-center block">Jawaban & Penjelasan</span>
                  <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-850/50">
                    <p className="text-slate-200 text-sm leading-relaxed text-center font-medium">
                      {currentCard.back}
                    </p>
                  </div>
                  
                  {/* Science Fact footer */}
                  <div className="border-t border-slate-800/80 pt-3">
                    <p className="text-[11px] text-amber-400/90 leading-relaxed text-center font-serif italic">
                      <strong className="text-amber-400">Fakta Sains:</strong> {currentCard.scienceFact}
                    </p>
                  </div>
                </div>

                <div className="flex justify-center items-center gap-2 text-xs text-slate-400 bg-slate-950/60 py-2 px-4 rounded-xl border border-slate-850 self-center">
                  <RotateCw className="w-4 h-4 text-amber-500" />
                  <span>Klik untuk Kembali ke Pertanyaan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stepper navigation bar */}
          <div className="flex items-center gap-6 mt-2">
            <button
              onClick={handlePrev}
              className="p-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
              title="Sebelumnya"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <span className="text-slate-400 text-sm font-mono font-bold">
              KARTU <span className="text-white">{currentIndex + 1}</span> DARI <span className="text-white">{filteredCards.length}</span>
            </span>

            <button
              onClick={handleNext}
              className="p-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
              title="Selanjutnya"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
          Tidak ada kartu belajar di kategori ini.
        </div>
      )}
    </div>
  );
}
