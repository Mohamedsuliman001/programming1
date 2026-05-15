import React, { useState, useEffect } from 'react';
import { questions, Question, QuestionCategory } from './data/questions';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { vs2015 } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import Swal from 'sweetalert2';
import { CheckCircle2, XCircle, ChevronRight, ChevronLeft, Menu, RefreshCcw, Home, Award, X } from 'lucide-react';

const CATEGORY_NAMES: Record<QuestionCategory | 'all', string> = {
  all: 'جميع الأسئلة',
  tf: 'صح وخطأ',
  mcq: 'اختر الإجابة',
  write: 'اكتب برنامج',
  correct: 'صحح الكود',
  output: 'اكتب ناتج التنفيذ',
};

interface UserAttempt {
  userAnswer: string;
  isCorrect?: boolean;
  showModel?: boolean;
}

export default function App() {
  const [attempts, setAttempts] = useState<Record<number, UserAttempt>>({});
  const [activeCategory, setActiveCategory] = useState<QuestionCategory | 'all'>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('cpp_test_progress');
    if (saved) {
      try {
        setAttempts(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading progress', e);
      }
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('cpp_test_progress', JSON.stringify(attempts));
  }, [attempts]);

  const filteredQuestions = questions.filter((q) => {
    if (activeCategory !== 'all' && q.category !== activeCategory) return false;
    return true;
  });

  const currentQ = filteredQuestions[currentIdx];

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(attempts).length;
  const correctCount = Object.values(attempts).filter(a => a.isCorrect === true).length;
  const wrongCount = Object.values(attempts).filter(a => a.isCorrect === false).length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const handleNext = () => {
    if (currentIdx < filteredQuestions.length - 1) setCurrentIdx(currentIdx + 1);
  };

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx(currentIdx - 1);
  };

  const handleClear = () => {
    Swal.fire({
      title: 'هل أنت متأكد؟',
      text: 'سيتم مسح جميع المحاولات والبدء من جديد!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'نعم، امسحها!',
      cancelButtonText: 'إلغاء'
    }).then((result) => {
      if (result.isConfirmed) {
        setAttempts({});
        setCurrentIdx(0);
        Swal.fire('تم المسح!', 'تم مسح محاولاتك بنجاح.', 'success');
      }
    });
  };

  const handleShowResult = () => {
    const gradedCount = correctCount + wrongCount;
    // For a fair percentage, we should only count questions that are automatically graded
    // Or we consider the percentage out of the questions answered so far.
    // The prompt says "إذا كانت النتيجة 90% فما فوق" 
    // Let's assume out of the graded questions (TF, MCQ, Output). 
    // Wait, the prompt says "يجب حساب الدرجة النهائية تلقائيًا."
    // Let's calculate based on total automatically gradable questions (70 questions: 25 TF, 25 MCQ, 10 Output).
    // Or just based on what they answered correctly out of the 70.
    const maxGrade = 60; // TF: 25, MCQ: 25, Output: 10
    let percent = Math.round((correctCount / maxGrade) * 100);
    if(gradedCount === 0) percent = 0;

    let evalText = 'تحتاج إلى مراجعة';
    let icon = 'error';
    if (percent >= 90) { evalText = 'ممتاز'; icon = 'success'; }
    else if (percent >= 80) { evalText = 'جيد جدًا'; icon = 'success'; }
    else if (percent >= 70) { evalText = 'جيد'; icon = 'success'; }
    else if (percent >= 50) { evalText = 'مقبول'; icon = 'warning'; }

    Swal.fire({
      title: 'نتيجتك النهائية',
      html: `
        <div class="text-xl mb-4">لقد أجبت بشكل صحيح على <b>${correctCount}</b> من أصل <b>${maxGrade}</b> سؤال قابل للتقييم التلقائي.</div>
        <div class="text-2xl font-bold text-center p-4 rounded-lg bg-gray-100">
          النسبة: ${percent}%
          <br/>
          التقييم: <span class="text-blue-600">${evalText}</span>
        </div>
        <div class="text-sm text-gray-500 mt-4">(أسئلة كتابة وتصحيح الكود يتم تقييمها ذاتياً)</div>
      `,
      icon: icon as any,
    });
  };

  return (
    <div className="flex flex-col min-h-[100dvh] h-[100dvh] bg-slate-50 font-sans text-right overflow-hidden" dir="rtl">
      {/* Header */}
      <header className="bg-indigo-900 text-white p-4 shadow-lg flex-shrink-0">
        <div className="flex justify-between items-center px-4 max-w-[1400px] w-full mx-auto">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold tracking-tight">اختبار شامل في برمجة 1 - C++</h1>
            <p className="text-indigo-200 text-sm">إعداد المهندس محمد أبوغفة</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-4 text-center">
              <div className="bg-indigo-800/50 px-3 py-1 rounded border border-indigo-700">
                <span className="block text-xs opacity-70">المجابة</span>
                <span className="font-mono font-bold">{answeredCount}</span>
              </div>
              <div className="bg-emerald-600/30 px-3 py-1 rounded border border-emerald-500/50">
                <span className="block text-xs opacity-70">صحيحة</span>
                <span className="font-mono font-bold text-emerald-300">{correctCount}</span>
              </div>
              <div className="bg-rose-600/30 px-3 py-1 rounded border border-rose-500/50">
                <span className="block text-xs opacity-70">خاطئة</span>
                <span className="font-mono font-bold text-rose-300">{wrongCount}</span>
              </div>
              <div className="bg-indigo-800/50 px-3 py-1 rounded border border-indigo-700">
                <span className="block text-xs opacity-70">الإجمالي</span>
                <span className="font-mono font-bold">{totalQuestions}</span>
              </div>
            </div>
            <button 
              className="md:hidden p-2 text-indigo-200 hover:text-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      <div className="bg-indigo-700 h-1 flex-shrink-0 w-full overflow-hidden">
        <div className="bg-emerald-400 h-full transition-all duration-500 shadow-[0_0_8px_rgba(52,211,153,0.5)]" style={{ width: `${progressPercent}%` }}></div>
      </div>

      {/* Main Content */}
      <main className="flex-grow flex flex-col md:flex-row p-4 md:p-6 gap-6 overflow-hidden max-w-[1400px] w-full mx-auto relative">
        
        {/* Sidebar */}
        <aside className={`absolute md:relative z-10 w-full md:w-64 bg-slate-50 md:bg-transparent flex-shrink-0 md:overflow-y-auto left-0 right-0 top-0 p-4 md:p-0 border-b border-slate-200 md:border-b-0 shadow-md md:shadow-none transition-transform duration-300 transform md:transform-none ${isMobileMenuOpen ? 'translate-y-0' : '-translate-y-[150%] md:translate-y-0'}`}>
          
          <div className="flex flex-col gap-2">
            {(Object.keys(CATEGORY_NAMES) as Array<keyof typeof CATEGORY_NAMES>).map(cat => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setCurrentIdx(0); setIsMobileMenuOpen(false); }}
                  className={isActive 
                    ? "w-full text-right p-3 rounded-lg bg-indigo-600 text-white font-semibold flex items-center gap-3 transition-colors shadow-sm"
                    : "w-full text-right p-3 rounded-lg bg-white text-slate-600 hover:bg-indigo-50 border border-slate-200 transition-colors"}
                >
                  {isActive && <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>}
                  {CATEGORY_NAMES[cat]}
                </button>
              );
            })}
          </div>

          <div className="mt-auto hidden md:block bg-indigo-50 border border-indigo-100 p-4 rounded-xl mt-4">
            <p className="text-xs text-indigo-900 mb-2">النسبة المئوية الحالية</p>
            <div className="text-3xl font-bold text-indigo-700">
              {Math.round((correctCount / Math.max(1, (correctCount + wrongCount))) * 100) || 0}%
            </div>
            <p className="text-[10px] text-indigo-500 mt-1 uppercase tracking-widest font-semibold">استمر في التقدم!</p>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {isMobileMenuOpen && (
          <div 
            className="absolute inset-0 bg-slate-900/20 z-0 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
        )}

        <section className="flex-grow flex flex-col gap-4 overflow-hidden relative z-0">
          <div className="flex justify-end items-center gap-2 mb-1 shrink-0">
            {filteredQuestions.length > 0 && (
              <div className="flex gap-2 w-full justify-between sm:justify-end">
                <button 
                  onClick={handlePrev} 
                  disabled={currentIdx === 0}
                  className="px-6 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50 transition-colors cursor-pointer"
                >السابق</button>
                <button 
                  onClick={handleNext} 
                  disabled={currentIdx === filteredQuestions.length - 1}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors cursor-pointer"
                >التالي</button>
              </div>
            )}
          </div>

          <div className="flex-grow flex flex-col overflow-hidden min-h-0">
            {filteredQuestions.length === 0 ? (
              <div className="bg-white p-8 rounded-2xl shadow-xl text-center border border-slate-200 text-slate-500 flex-grow flex items-center justify-center">
                لا توجد أسئلة تطابق بحثك.
              </div>
            ) : (
               <QuestionCard 
                  key={currentQ.id}
                  question={currentQ} 
                  attempt={attempts[currentQ.id]}
                  onAttempt={(attempt) => setAttempts(prev => ({...prev, [currentQ.id]: attempt}))}
                  indexInFilter={currentIdx + 1}
                  totalInFilter={filteredQuestions.length}
                  handleClear={handleClear}
                  handleShowResult={handleShowResult}
               />
            )}
          </div>
        </section>

      </main>
    </div>
  );
}

// Subcomponent for Question Card
function QuestionCard({ 
  question, 
  attempt, 
  onAttempt,
  indexInFilter,
  totalInFilter,
  handleClear,
  handleShowResult
}: { 
  question: Question; 
  attempt?: UserAttempt; 
  onAttempt: (a: UserAttempt) => void;
  indexInFilter: number;
  totalInFilter: number;
  handleClear: () => void;
  handleShowResult: () => void;
}) {

  const [localInput, setLocalInput] = useState(attempt?.userAnswer || '');

  // Reset local input if question changes
  useEffect(() => {
    setLocalInput(attempt?.userAnswer || '');
  }, [question.id, attempt?.userAnswer]);

  const handleTFClick = (ans: string) => {
    if(attempt) return;
    const isCorrect = ans === question.correctAnswer;
    onAttempt({ userAnswer: ans, isCorrect });
  };

  const handleMCQClick = (ans: string) => {
    if(attempt) return;
    const isCorrect = ans === question.correctAnswer;
    onAttempt({ userAnswer: ans, isCorrect });
  };

  const handleCheckOutput = () => {
    if(!localInput.trim()) return;
    // Normalize newlines for output comparison
    const normalizedInput = localInput.trim().replace(/\r\n/g, '\n');
    const normalizedCorrect = question.correctAnswer.trim().replace(/\r\n/g, '\n');
    
    const isCorrect = normalizedInput === normalizedCorrect;
    onAttempt({ userAnswer: localInput, isCorrect });
  };

  const handleShowModel = () => {
    if(!localInput.trim()) {
      Swal.fire({ title: 'تنبيه', text: 'يرجى كتابة محاولة أولاً قبل عرض الإجابة النموذجية!', icon: 'warning' });
      return;
    }
    onAttempt({ userAnswer: localInput, showModel: true });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8 flex flex-col flex-grow overflow-y-auto w-full animate-in fade-in slide-in-from-bottom-4">
      <div className="flex-grow">
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">سؤال رقم {question.id}</span>
          <span className="text-slate-400 text-xs text-left" dir="ltr">
            {indexInFilter} / {totalInFilter}
          </span>
        </div>

        <h2 className="text-xl font-bold text-slate-800 mb-6 whitespace-pre-wrap leading-relaxed">
          {question.text}
        </h2>

        {question.codeSnippet && (
          <div className="bg-slate-900 rounded-lg p-5 font-mono text-sm leading-relaxed text-slate-300 mb-8 overflow-hidden text-left" dir="ltr">
            <div className="flex justify-between items-center mb-3 border-b border-slate-700 pb-2">
              <span className="text-slate-500 text-xs">معاينة الكود (C++)</span>
            </div>
            <SyntaxHighlighter language="cpp" style={vs2015} customStyle={{ padding: 0, background: 'transparent' }}>
              {question.codeSnippet}
            </SyntaxHighlighter>
          </div>
        )}

        <div className="mb-8">
          {question.category === 'tf' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['صح', 'خطأ'].map((opt) => {
                const isSelected = attempt?.userAnswer === opt;
                const isAnsCorrect = isSelected && attempt.isCorrect;
                const isAnsWrong = isSelected && !attempt.isCorrect;
                
                let baseClass = "flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-right group ";
                let spanClass = "w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0 ";
                
                if (isAnsCorrect) {
                  baseClass += "border-emerald-500 bg-emerald-50";
                  spanClass += "bg-emerald-500 text-white";
                } else if (isAnsWrong) {
                  baseClass += "border-rose-500 bg-rose-50";
                  spanClass += "bg-rose-500 text-white";
                } else {
                  baseClass += "border-slate-100 hover:border-indigo-300 bg-white";
                  spanClass += "bg-slate-100 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600";
                }

                return (
                  <button 
                    key={opt}
                    onClick={() => handleTFClick(opt)}
                    disabled={!!attempt}
                    className={baseClass}
                  >
                    <span className={spanClass}>
                      {isAnsCorrect ? <CheckCircle2 size={20}/> : isAnsWrong ? <XCircle size={20}/> : opt === "صح" ? 'T' : 'F'}
                    </span>
                    <span className={isAnsCorrect ? "text-emerald-900 font-semibold" : isAnsWrong ? "text-rose-900 font-semibold" : "text-slate-700"}>
                      {opt} {isAnsCorrect && "(إجابة صحيحة)"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {question.category === 'mcq' && question.options && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((opt, i) => {
                const isSelected = attempt?.userAnswer === opt;
                const isAnsCorrect = isSelected && attempt.isCorrect;
                const isAnsWrong = isSelected && !attempt.isCorrect;
                const isActuallyCorrect = attempt && opt === question.correctAnswer;
                const letter = String.fromCharCode(65 + i);

                let baseClass = "flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-right group ";
                let spanClass = "w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0 ";
                
                if (isAnsCorrect || isActuallyCorrect) {
                  baseClass += "border-emerald-500 bg-emerald-50";
                  spanClass += "bg-emerald-500 text-white";
                } else if (isAnsWrong) {
                  baseClass += "border-rose-500 bg-rose-50";
                  spanClass += "bg-rose-500 text-white";
                } else {
                  baseClass += "border-slate-100 hover:border-indigo-300 bg-white";
                  spanClass += "bg-slate-100 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600";
                }

                return (
                  <button 
                    key={i}
                    onClick={() => handleMCQClick(opt)}
                    disabled={!!attempt}
                    className={baseClass}
                  >
                    <span className={spanClass}>
                      {isAnsCorrect || isActuallyCorrect ? <CheckCircle2 size={20}/> : isAnsWrong ? <XCircle size={20}/> : letter}
                    </span>
                    <span className={isAnsCorrect || isActuallyCorrect ? "text-emerald-900 font-semibold" : isAnsWrong ? "text-rose-900 font-semibold" : "text-slate-700"} dir="ltr">
                      {opt} {(isAnsCorrect || isActuallyCorrect) && "(إجابة صحيحة)"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {(question.category === 'write' || question.category === 'correct') && (
           <div className="flex flex-col gap-4">
              <textarea 
                className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 transition-all outline-none text-left font-mono min-h-[150px] resize-y"
                dir="ltr"
                placeholder="Write your C++ code here..."
                value={localInput}
                onChange={(e) => setLocalInput(e.target.value)}
                disabled={attempt?.showModel}
              />
              {attempt?.showModel && (
                <div className="mt-4 animate-in fade-in">
                  <div className="bg-slate-900 rounded-lg p-5 font-mono text-sm leading-relaxed text-slate-300 overflow-hidden text-left" dir="ltr">
                    <div className="flex justify-between items-center mb-3 border-b border-slate-700 pb-2">
                      <span className="text-emerald-400 font-semibold">الإجابة النموذجية</span>
                    </div>
                    <SyntaxHighlighter language="cpp" style={vs2015} customStyle={{ padding: 0, background: 'transparent' }}>
                      {question.modelAnswer || ''}
                    </SyntaxHighlighter>
                  </div>
                </div>
              )}
           </div>
          )}

          {question.category === 'output' && (
           <div className="flex flex-col gap-4">
              <textarea 
                className={`w-full p-4 rounded-xl border-2 transition-all outline-none text-left font-mono min-h-[100px] ${attempt ? (attempt.isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-rose-500 bg-rose-50 text-rose-900') : 'border-slate-100 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100'}`}
                dir="ltr"
                placeholder="Write the expected output here..."
                value={localInput}
                onChange={(e) => setLocalInput(e.target.value)}
                disabled={!!attempt}
              />
              {attempt && !attempt.isCorrect && (
                <div className="mt-4 animate-in fade-in">
                  <div className="bg-slate-900 rounded-lg p-5 font-mono text-sm leading-relaxed text-slate-300 overflow-hidden text-left" dir="ltr">
                    <div className="flex justify-between items-center mb-3 border-b border-slate-700 pb-2">
                      <span className="text-emerald-400 font-semibold">الناتج الصحيح</span>
                    </div>
                    <div className="whitespace-pre-wrap">{question.correctAnswer}</div>
                  </div>
                </div>
              )}
           </div>
          )}
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4"> 
        {(!attempt && (question.category === 'write' || question.category === 'correct' || question.category === 'output')) && (
          <button 
            onClick={question.category === 'output' ? handleCheckOutput : handleShowModel}
            className="w-full md:w-auto bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:scale-[1.02] transition-transform"
          >
            {question.category === 'output' ? 'تحقق من الإجابة' : 'عرض الإجابة النموذجية'}
          </button>
        )}
        
        <div className="flex flex-row flex-wrap justify-center md:justify-end gap-6 md:gap-4 w-full md:w-auto mt-4 md:mt-0 ml-0 mr-auto"> 
          <button onClick={handleClear} className="text-slate-400 hover:text-rose-500 text-sm flex items-center gap-2 transition-colors">
            <RefreshCcw size={16} /> مسح المحاولة
          </button> 
          <button onClick={handleShowResult} className="text-slate-400 hover:text-indigo-600 text-sm flex items-center gap-2 transition-colors">
            <Award size={16} /> عرض النتيجة النهائية
          </button>
        </div>
      </div>
    </div>
  );
}
