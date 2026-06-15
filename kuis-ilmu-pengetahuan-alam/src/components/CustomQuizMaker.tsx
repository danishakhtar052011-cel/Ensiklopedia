import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QuizQuestion, CustomQuiz } from '../types';
import { 
  Plus, 
  Trash2, 
  Save, 
  PenTool, 
  Info, 
  CheckCircle,
  HelpCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface CustomQuizMakerProps {
  onQuizCreated: (quiz: CustomQuiz) => void;
  createdQuizzes: CustomQuiz[];
  onDeleteQuiz: (id: string) => void;
}

export default function CustomQuizMaker({ onQuizCreated, createdQuizzes, onDeleteQuiz }: CustomQuizMakerProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  // Temporary creation question state
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [qText, setQText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState<number>(0);
  const [explanation, setExplanation] = useState('');
  const [difficulty, setDifficulty] = useState<'mudah' | 'sedang' | 'sulit'>('sedang');

  const [notif, setNotif] = useState<string | null>(null);

  const handleOptionChange = (idx: number, val: string) => {
    const updated = [...options];
    updated[idx] = val;
    setOptions(updated);
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim() || options.some(opt => !opt.trim()) || !explanation.trim()) {
      alert('Mohon lengkapi teks pertanyaan, seluruh opsi pilihan ganda, dan penjelasan ilmiah.');
      return;
    }

    const newQ: QuizQuestion = {
      id: `custom_q_${Date.now()}_${questions.length}`,
      category: 'custom',
      difficulty,
      question: qText,
      options: [...options],
      correctAnswer,
      explanation
    };

    setQuestions([...questions, newQ]);
    
    // Reset temporary states
    setQText('');
    setOptions(['', '', '', '']);
    setCorrectAnswer(0);
    setExplanation('');
  };

  const handleRemoveQuestion = (idx: number) => {
    setQuestions(questions.filter((_, i) => i !== idx));
  };

  const handleSaveQuiz = () => {
    if (!title.trim() || !description.trim()) {
      alert('Mohon isi judul kuis dan deskripsi ringkasnya terlebih dahulu.');
      return;
    }

    if (questions.length === 0) {
      alert('Kuis harus memiliki minimal satu pertanyaan aktif.');
      return;
    }

    const newQuiz: CustomQuiz = {
      id: `custom_quiz_${Date.now()}`,
      title,
      description,
      questions,
      createdAt: new Date().toLocaleDateString('id-ID')
    };

    onQuizCreated(newQuiz);
    
    // Clear whole form
    setTitle('');
    setDescription('');
    setQuestions([]);
    
    setNotif('Hore! Kuis buatanmu berhasil didaftarkan ke Laboratorium Latihan.');
    setTimeout(() => setNotif(null), 4000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6" id="quiz-builder">
      {/* Header Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
            <PenTool className="w-3.5 h-3.5" /> Kreasi Kuis Mandiri
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Perancang Soal Sains</h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Tantang rekan belajar dengan merumuskan kuis fisik, opsi pilihan ganda fiktif, serta ulasan teori ilmiah buatanmu sendiri.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {notif && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-semibold flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" /> {notif}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: BUILDER FORM */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section 1: Quiz Manifest */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider">1. Detail Kuis Utama</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 font-semibold mb-1">Judul Kuis</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Kuis Ekosistem Sungai Desa"
                  className="w-full bg-slate-950 text-white text-xs border border-slate-850 p-3 rounded-xl focus:outline-none focus:border-cyan-500 transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 font-semibold mb-1">Deskripsi Singkat</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Contoh: Menguji pemahaman rantai makanan dan populasi hewan air tawar."
                  rows={2}
                  className="w-full bg-slate-950 text-white text-xs border border-slate-850 p-3 rounded-xl focus:outline-none focus:border-cyan-500 transition-all font-medium resize-none"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Question Maker */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider">2. Tulis Pertanyaan</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 font-semibold mb-1">Teks Pertanyaan</label>
                <input 
                  type="text" 
                  value={qText}
                  onChange={(e) => setQText(e.target.value)}
                  placeholder="Contoh: Apa nama zat cair pembawa sel darah merah?"
                  className="w-full bg-slate-950 text-white text-xs border border-slate-850 p-3 rounded-xl focus:outline-none focus:border-cyan-500 transition-all font-medium"
                />
              </div>

              {/* 4 options */}
              <div className="space-y-2">
                <label className="block text-xs text-slate-400 font-semibold">Opsi Pilihan Ganda & Tentukan Kunci Benar (Centang)</label>
                {options.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      name="correct_answer_index"
                      checked={correctAnswer === idx}
                      onChange={() => setCorrectAnswer(idx)}
                      className="w-4 h-4 cursor-pointer accent-cyan-500"
                      title="Atur sebagai Kunci Jawaban Benar"
                    />
                    <input 
                      type="text" 
                      value={opt}
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                      placeholder={`Opsi ${String.fromCharCode(65 + idx)}`}
                      className="w-full bg-slate-950 text-white text-xs border border-slate-850 p-2.5 rounded-xl focus:outline-none focus:border-cyan-500 transition-all font-medium"
                    />
                  </div>
                ))}
              </div>

              {/* explanation */}
              <div>
                <label className="block text-xs text-slate-400 font-semibold mb-1">Ulasan Ilmiah (Penjelasan Kunci)</label>
                <textarea 
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Berikan bukti ilmiah singkat mengapa jawaban itu benar agar membantu proses belajar..."
                  rows={2}
                  className="w-full bg-slate-950 text-white text-xs border border-slate-850 p-3 rounded-xl focus:outline-none focus:border-cyan-500 transition-all font-medium resize-none"
                />
              </div>

              <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-850">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span>Tingkat Kategori:</span>
                  <select 
                    value={difficulty} 
                    onChange={(e: any) => setDifficulty(e.target.value)}
                    className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded p-1"
                  >
                    <option value="mudah">Mudah</option>
                    <option value="sedang">Sedang</option>
                    <option value="sulit">Sulit</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleAddQuestion}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Masukkan Soal
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PREVIEW & MANIFEST SUMMARY */}
        <div className="lg:col-span-5 space-y-6">
          {/* Active compiled questions list in current draft */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider flex justify-between items-center">
              <span>Draf Pertanyaan ({questions.length})</span>
              {questions.length > 0 && (
                <button
                  onClick={handleSaveQuiz}
                  className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold rounded-lg text-[10px] uppercase tracking-wider transition-all flex items-center gap-1 shadow-lg shadow-cyan-500/10"
                >
                  <Save className="w-3 h-3" /> Simpan Kuis Fisik
                </button>
              )}
            </h3>

            {questions.length > 0 ? (
              <div className="space-y-3.5 max-h-[420px] overflow-y-auto pr-1">
                {questions.map((q, idx) => (
                  <div key={q.id} className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 space-y-2.5 relative group">
                    <button
                      onClick={() => handleRemoveQuestion(idx)}
                      className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 transition-colors p-1"
                      title="Hapus Pertanyaan ini"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="text-[10px] font-mono text-cyan-400 block uppercase">
                      SOAL #{idx + 1} // {q.difficulty}
                    </div>

                    <h4 className="text-white text-xs font-bold leading-relaxed pr-6">
                      {q.question}
                    </h4>

                    <div className="space-y-1 pl-1">
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx} className="text-[10px] flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${oIdx === q.correctAnswer ? 'bg-emerald-400' : 'bg-slate-800'}`} />
                          <span className={oIdx === q.correctAnswer ? 'text-emerald-400 font-semibold' : 'text-slate-400'}>
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-8 text-center text-slate-400 flex flex-col items-center justify-center gap-2">
                <HelpCircle className="w-8 h-8 text-slate-600" />
                <p className="text-xs leading-normal">
                  Belum ada pertanyaan terdaftar. Gunakan formulir di sebelah kiri untuk menyusun soal.
                </p>
              </div>
            )}
          </div>

          {/* List of successfully registered Custom Quizzes */}
          {createdQuizzes.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="font-bold text-white text-xs uppercase tracking-wider">
                Kuis yang Berhasil Disimpan ({createdQuizzes.length})
              </h3>
              
              <div className="space-y-2">
                {createdQuizzes.map((quiz) => (
                  <div key={quiz.id} className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <div className="overflow-hidden">
                      <span className="font-bold text-white text-xs block truncate">{quiz.title}</span>
                      <span className="text-[9px] text-slate-500 font-mono block">DIBUAT: {quiz.createdAt} // {quiz.questions.length} SOAL</span>
                    </div>
                    
                    <button
                      onClick={() => onDeleteQuiz(quiz.id)}
                      className="text-slate-500 hover:text-red-400 transition-colors p-2"
                      title="Hapus Kuis Semesta"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
