import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QuizQuestion, Category } from '../types';
import { SCIENCE_QUESTIONS } from '../data/scienceData';
import { 
  ArrowRight, 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  Play, 
  Dna, 
  Compass, 
  FlaskConical, 
  Calculator,
  RefreshCw,
  Home,
  Bookmark,
  Award,
  BookOpen,
  Atom,
  Clock,
  Heart
} from 'lucide-react';

interface PracticeQuizProps {
  customQuizzes: QuizQuestion[];
  onQuizComplete: (score: number, correctAnswers: number, category: string) => void;
  onGoHome: () => void;
}

export default function PracticeQuiz({ customQuizzes, onQuizComplete, onGoHome }: PracticeQuizProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'custom' | null>(null);
  const [currentQuestions, setCurrentQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [incorrectList, setIncorrectList] = useState<{question: QuizQuestion, chosen: number}[]>([]);

  // Category details mapping
  const categoriesList = [
    {
      id: 'biologi' as Category,
      title: 'Biologi (Organisme & Sel)',
      description: 'Selidiki kinerja organel sel, fotosintesis tumbuhan, kelenjar metabolisme, serta adaptasi faali.',
      icon: Dna,
      color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-500/40',
      difficulty: 'Mudah - Sulit',
      qCount: SCIENCE_QUESTIONS.filter(q => q.category === 'biologi').length
    },
    {
      id: 'fisika' as Category,
      title: 'Fisika (Gaya & Energi)',
      description: 'Kupas rahasia gelombang bunyi, induksi magnet, perpindahan kalor konduksi, serta hukum mekanis Newton.',
      icon: Atom,
      color: 'text-purple-400 border-purple-500/20 bg-purple-500/5 hover:border-purple-500/40',
      difficulty: 'Sedang - Sulit',
      qCount: SCIENCE_QUESTIONS.filter(q => q.category === 'fisika').length
    },
    {
      id: 'kimia' as Category,
      title: 'Kimia (Materi & Larutan)',
      description: 'Eksplorasi wujud atom hidrogen, senyawa homogen kimia cuka, serta proses menyublim kapur barus.',
      icon: FlaskConical,
      color: 'text-pink-400 border-pink-500/20 bg-pink-500/5 hover:border-pink-500/40',
      difficulty: 'Mudah - Sulit',
      qCount: SCIENCE_QUESTIONS.filter(q => q.category === 'kimia').length
    },
    {
      id: 'astronomi' as Category,
      title: 'Astronomi (Bumi & Antariksa)',
      description: 'Mengorbit rasi bintang Bima Sakti, rotasi atmosfer bumi, serta suhu ekstrem planet Venus.',
      icon: Compass,
      color: 'text-sky-400 border-sky-500/20 bg-sky-500/5 hover:border-sky-500/40',
      difficulty: 'Sedang - Sulit',
      qCount: SCIENCE_QUESTIONS.filter(q => q.category === 'astronomi').length
    }
  ];

  const handleStartQuiz = (category: Category | 'custom') => {
    let list: QuizQuestion[] = [];
    if (category === 'custom') {
      list = customQuizzes;
    } else {
      list = SCIENCE_QUESTIONS.filter(q => q.category === category);
    }

    // Shuffle simple questions if desired (or keep static order for standard calibration)
    setCurrentQuestions(list);
    setSelectedCategory(category);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setScore(0);
    setCorrectAnswersCount(0);
    setQuizFinished(false);
    setIncorrectList([]);
  };

  const handleOptionClick = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || hasAnswered) return;
    
    setHasAnswered(true);
    const question = currentQuestions[currentIndex];
    const isCorrect = selectedOption === question.correctAnswer;

    if (isCorrect) {
      setScore(prev => prev + Math.round(100 / currentQuestions.length));
      setCorrectAnswersCount(prev => prev + 1);
    } else {
      setIncorrectList(prev => [...prev, { question, chosen: selectedOption }]);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < currentQuestions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setHasAnswered(false);
    } else {
      setQuizFinished(true);
      // Finalized score calculation
      const finalScore = Math.min(100, Math.round((correctAnswersCount / currentQuestions.length) * 100));
      onQuizComplete(finalScore, correctAnswersCount, selectedCategory || 'umum');
    }
  };

  const currentQ = currentQuestions[currentIndex];

  return (
    <div className="w-full max-w-4xl mx-auto" id="quiz-playground">
      <AnimatePresence mode="wait">
        {/* VIEW 1: CATEGORY SELECTION */}
        {selectedCategory === null && (
          <motion.div
            key="selection"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden text-center md:text-left">
              <h2 className="text-2xl font-extrabold text-white tracking-tight">Pilih Bidang Laboratorium Kuis</h2>
              <p className="text-slate-400 text-sm mt-1">
                Setiap kategori berisi 8 pertanyaan komprehensif lengkap disertai visual ulasan penjelasan ilmiah di akhir sesi kuis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categoriesList.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleStartQuiz(cat.id)}
                    className={`flex flex-col text-left p-6 rounded-2xl border transition-all duration-300 relative group overflow-hidden ${cat.color}`}
                  >
                    {/* Background accent decor */}
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all">
                      <Icon className="w-24 h-24" />
                    </div>

                    <div className="flex gap-4 items-center mb-3">
                      <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base">{cat.title}</h3>
                        <span className="text-[10px] text-slate-400 font-mono">TINGKAT: {cat.difficulty}</span>
                      </div>
                    </div>

                    <p className="text-slate-400 text-xs leading-relaxed mb-4">
                      {cat.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between w-full border-t border-slate-900 pt-3">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">{cat.qCount} Soal Utama</span>
                      <span className="text-xs font-semibold text-white group-hover:translate-x-1.5 transition-transform flex items-center gap-1">
                        Mulai Tes <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom crafted Quizzes segment */}
            {customQuizzes.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-cyan-400" /> Kuis Kreasimu Sendiri ({customQuizzes.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={() => handleStartQuiz('custom')}
                    className="flex flex-col text-left p-5 bg-cyan-950/20 border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl transition-all relative group"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                      <h4 className="font-bold text-white text-sm">Mainkan Kuis Buatanmu</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal mb-3">
                      Rangkaian pertanyaan kustom buatanmu sendiri yang tersimpan secara lokal dan siap diujicobakan.
                    </p>
                    <div className="text-[10px] font-mono text-cyan-400 mt-auto">
                      TOTAL SOAL: {customQuizzes.length} SOAL
                    </div>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* VIEW 2: ACTIVE QUIZ PLAYGROUND */}
        {selectedCategory !== null && !quizFinished && currentQuestions.length > 0 && (
          <motion.div
            key="gameplay"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Upper Stepper status progress */}
            <div className="flex items-center justify-between bg-slate-900 border border-slate-850 px-5 py-3 rounded-2xl">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1 border-r border-slate-800 pr-3 mr-1"
                >
                  Batal
                </button>
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Kategori: {selectedCategory}
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-400">
                SOAL <span className="text-white">{currentIndex + 1}</span> DARI <span className="text-white">{currentQuestions.length}</span>
              </span>
            </div>

            {/* Visual thin line progress */}
            <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-teal-500 to-sky-500 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / currentQuestions.length) * 100}%` }}
              />
            </div>

            {/* QUESTION DISPLAY CARD */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
              <div className="space-y-3">
                <span className="px-2.5 py-0.5 bg-slate-950 border border-slate-800 text-slate-400 rounded-md text-[10px] font-mono uppercase">
                  SOAL ID: {currentQ.id} // {currentQ.difficulty}
                </span>
                <h3 className="text-white text-lg md:text-xl font-bold leading-relaxed tracking-tight">
                  {currentQ.question}
                </h3>
              </div>

              {/* Multiple Choice Options List */}
              <div className="grid grid-cols-1 gap-2.5">
                {currentQ.options.map((option, idx) => {
                  let optStyle = 'border-slate-800/80 bg-slate-950/40 text-slate-300 hover:border-slate-700 hover:bg-slate-950/70';
                  
                  if (selectedOption === idx) {
                    optStyle = 'border-blue-500/40 bg-blue-950/20 text-white font-semibold ring-2 ring-blue-500/30';
                  }

                  if (hasAnswered) {
                    const isCorrect = idx === currentQ.correctAnswer;
                    const isSelected = idx === selectedOption;

                    if (isCorrect) {
                      optStyle = 'border-emerald-500 bg-emerald-950/30 text-emerald-300 font-extrabold ring-4 ring-emerald-500/10 scale-[1.01]';
                    } else if (isSelected) {
                      optStyle = 'border-rose-500 bg-rose-950/30 text-rose-300 font-semibold ring-4 ring-rose-500/10';
                    } else {
                      optStyle = 'opacity-40 border-slate-900 bg-slate-950/20 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(idx)}
                      disabled={hasAnswered}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border text-left text-xs md:text-sm transition-all duration-200 ${optStyle}`}
                    >
                      <span>{option}</span>
                      {hasAnswered ? (
                        idx === currentQ.correctAnswer ? (
                          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                        ) : idx === selectedOption ? (
                          <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                        ) : null
                      ) : (
                        <span className="w-5 h-5 rounded-full border border-slate-800 flex items-center justify-center text-[10px] text-slate-500 group-hover:border-slate-705">
                          {String.fromCharCode(65 + idx)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* ACTION TOGGLE BUTTONS */}
              <div className="pt-4 border-t border-slate-850 flex justify-end gap-3">
                {!hasAnswered ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-blue-600/10 flex items-center gap-1.5"
                  >
                    Kirim Jawaban <CheckCircle className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-emerald-600/10 flex items-center gap-1.5"
                  >
                    {currentIndex + 1 === currentQuestions.length ? 'Lihat Hasil Ahli' : 'Pertanyaan Selanjutnya'} <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* DETAILED EXPLANATION EXPANSION DRAWER */}
            <AnimatePresence>
              {hasAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-slate-900 border border-slate-850 p-6 rounded-3xl space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-amber-400" />
                    <h4 className="font-bold text-white text-sm uppercase tracking-wide">Ulasan Ilmiah</h4>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* VIEW 3: SUMMARY SCORE & PERFORMANCE STATS */}
        {quizFinished && (
          <motion.div
            key="scorecard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Large Card results */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <Award className="w-64 h-64 text-amber-500 animate-pulse" />
              </div>

              {/* Title feedback */}
              <div className="space-y-2">
                <div className="inline-flex items-center justify-center p-4 bg-amber-500/10 text-amber-400 rounded-full mb-2 border border-amber-500/20">
                  <Award className="w-10 h-10" />
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Kuis Selesai!</h2>
                <p className="text-slate-400 text-xs">
                  Kamu berhasil merampungkan petualangan sains di bidang <span className="text-white font-semibold capitalize">{selectedCategory}</span>.
                </p>
              </div>

              {/* Multi data grids */}
              <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto">
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Nilai Tes</span>
                  <span className="text-2xl font-mono font-extrabold text-amber-400">
                    {Math.min(100, Math.round((correctAnswersCount / currentQuestions.length) * 100))}
                  </span>
                </div>
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Akurasi</span>
                  <span className="text-lg font-mono font-bold text-white mt-1 block">
                    {correctAnswersCount} / {currentQuestions.length}
                  </span>
                </div>
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">XP Diperoleh</span>
                  <span className="text-lg font-mono font-bold text-emerald-400 mt-1 block">
                    +{correctAnswersCount * 15} XP
                  </span>
                </div>
              </div>

              {/* Progress gauge visual statement */}
              <div className="space-y-2">
                <p className="text-xs text-slate-300">
                  {correctAnswersCount === currentQuestions.length 
                    ? 'Nilai Sempurna! Kamu memahami konsep dasar sains dengan presisi luar biasa!'
                    : correctAnswersCount >= currentQuestions.length / 2 
                      ? 'Luar biasa! Pengetahuan dasarmu sudah sangat kuat. Baca penjelasannya untuk belajar maksimal.'
                      : 'Jangan berkecil hati! Sains membutuhkan banyak eksperimen dan latihan berkelanjutan.'}
                </p>
              </div>

              {/* Action tabs buttons */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-4 border-t border-slate-850">
                <button
                  onClick={() => handleStartQuiz(selectedCategory)}
                  className="w-full sm:w-auto px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" /> Ulangi Kuis
                </button>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-blue-600/10 flex items-center justify-center gap-1.5"
                >
                  Pilih Kategori Lain
                </button>
                <button
                  onClick={onGoHome}
                  className="w-full sm:w-auto px-6 py-2.5 border border-slate-800 text-slate-400 hover:text-white text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  <Home className="w-4 h-4" /> Dashboard
                </button>
              </div>
            </div>

            {/* ERROR RECOVERY MODE - INCORRECT QUESTIONS REVIEW SCREEN */}
            {incorrectList.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-2.5 border-b border-slate-850 pb-3">
                  <span className="p-2 bg-red-500/10 text-red-400 rounded-lg">
                    <Heart className="w-4 h-4 fill-current" />
                  </span>
                  <div>
                    <h3 className="font-bold text-white text-sm">Ulasan Jawaban Salah ({incorrectList.length})</h3>
                    <p className="text-[11px] text-slate-500">Mempelajari kegagalan adalah kunci utama penemuan ilmiah.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {incorrectList.map(({ question, chosen }, idx) => (
                    <div key={idx} className="bg-slate-950/60 rounded-xl p-4 border border-slate-850 space-y-3">
                      <div className="text-xs font-bold text-slate-300">
                        Soal: "{question.question}"
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="bg-red-950/20 border border-red-500/20 p-2 rounded text-red-300">
                          Jawabanmu: <span className="font-semibold">{question.options[chosen]}</span>
                        </div>
                        <div className="bg-emerald-950/20 border border-emerald-500/20 p-2 rounded text-emerald-300">
                          Kunci Benar: <span className="font-bold">{question.options[question.correctAnswer]}</span>
                        </div>
                      </div>
                      <div className="text-[11px] text-slate-400 leading-normal border-t border-slate-900 pt-2 bg-slate-900/40 p-2 rounded">
                        <strong className="text-slate-300">Detail Alasan:</strong> {question.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
