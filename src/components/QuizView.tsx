import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Award } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { getReferenceById } from '../data/references';
import { QuizCategory, QuizQuestion, SavedQuizBest } from '../types/app';

interface QuizViewProps {
  bestScore: SavedQuizBest | null;
  onSaveBest: (score: number, total: number) => void;
}

const CATEGORIES: { id: QuizCategory; label: string }[] = [
  { id: 'all', label: '전체 문항' },
  { id: 'heat_cold', label: '온열·한랭질환' },
  { id: 'trauma_burn', label: '외상·화상·골절' },
  { id: 'cardiac_faint', label: '심정지·실신' },
];

export const QuizView: React.FC<QuizViewProps> = ({ bestScore, onSaveBest }) => {
  const [category, setCategory] = useState<QuizCategory>('all');
  const [activeList, setActiveList] = useState<QuizQuestion[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ questionId: string; selected: number; correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);

  const availableQuestions = useMemo(() => {
    if (category === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.category === category);
  }, [category]);

  const startQuiz = (list: QuizQuestion[]) => {
    setActiveList(list);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
  };

  const handleSelectOption = (index: number) => {
    if (!activeList || selectedOption !== null) return;
    const current = activeList[currentIndex];
    setSelectedOption(index);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: current.id,
        selected: index,
        correct: index === current.correctIndex,
      },
    ]);
  };

  const handleNext = () => {
    if (!activeList) return;
    if (currentIndex + 1 >= activeList.length) {
      const correctCount = answers.filter((a) => a.correct).length;
      if (category === 'all' && activeList.length === QUIZ_QUESTIONS.length) {
        onSaveBest(correctCount, activeList.length);
      }
      setFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  // Start screen
  if (!activeList) {
    return (
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-olive-950">응급처치 지식 확인 퀴즈</h1>
          <p className="text-sm text-khaki-700">
            공식 응급처치 지침을 바탕으로 한 객관식 문제를 풀며 올바른 대처법을 점검합니다.
          </p>
        </div>

        <section className="bg-white border border-khaki-200 rounded-3xl p-6 sm:p-8 space-y-6 max-w-2xl">
          <div className="space-y-2.5">
            <h2 className="text-sm font-bold text-olive-950">학습할 분야 선택</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`min-h-[46px] px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                    category === cat.id
                      ? 'bg-olive-800 text-white border-olive-900'
                      : 'bg-white text-olive-900 border-khaki-200 hover:border-olive-600'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-khaki-100 pt-5">
            <div className="text-sm text-khaki-700 space-y-0.5">
              <p>
                출제 문항: <strong className="text-olive-950 font-mono tabular-nums">{availableQuestions.length}문제</strong>
              </p>
              {bestScore && (
                <p className="text-xs">
                  전체 최고 기록: <span className="font-mono font-semibold text-olive-800 tabular-nums">{bestScore.score}/{bestScore.total}</span> ({bestScore.date})
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => startQuiz(availableQuestions)}
              className="h-12 px-6 rounded-xl bg-olive-800 hover:bg-olive-900 text-white font-bold text-sm inline-flex items-center gap-2"
            >
              <span>퀴즈 시작하기</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  // Results screen
  if (finished) {
    const score = answers.filter((a) => a.correct).length;
    const total = activeList.length;
    const pct = Math.round((score / total) * 100);
    const wrongQuestions = activeList.filter((q) => {
      const a = answers.find((item) => item.questionId === q.id);
      return a && !a.correct;
    });

    return (
      <div className="space-y-6">
        <section className="bg-white border border-khaki-200 rounded-3xl p-6 sm:p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-olive-100 text-olive-900 flex items-center justify-center mx-auto">
            <Award className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-khaki-700">퀴즈 결과 확인</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-olive-950 font-mono tabular-nums mt-1">
              {score} / {total}
            </h1>
            <p className="text-sm font-medium text-olive-800 mt-1 tabular-nums">
              정답률 {pct}% · {pct >= 80 ? '핵심 대처법을 잘 숙지하고 있습니다.' : '오답 해설의 올바른 대처 방법을 다시 확인하세요.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {wrongQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => startQuiz(wrongQuestions)}
                className="h-12 px-5 rounded-xl bg-alert-red hover:bg-alert-red-dark text-white text-sm font-semibold"
              >
                오답 {wrongQuestions.length}문제 다시 풀기
              </button>
            )}
            <button
              type="button"
              onClick={() => startQuiz(availableQuestions)}
              className="h-12 px-5 rounded-xl bg-olive-800 hover:bg-olive-900 text-white text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>처음부터 다시</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveList(null)}
              className="h-12 px-5 rounded-xl border border-khaki-200 bg-white hover:bg-olive-50 text-olive-900 text-sm font-semibold"
            >
              분야 선택으로
            </button>
          </div>
        </section>

        {wrongQuestions.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-olive-950">틀린 문제 · 올바른 대처 복습</h2>
            {wrongQuestions.map((q) => (
              <article key={q.id} className="bg-white border border-red-200 rounded-2xl p-5 space-y-2.5">
                <p className="text-xs font-semibold text-alert-red">{q.categoryLabel}</p>
                <h3 className="text-base font-bold text-olive-950">{q.question}</h3>
                <p className="text-sm font-semibold text-olive-900 bg-olive-50 border border-khaki-200 rounded-xl p-3">
                  정답: {q.options[q.correctIndex]}
                </p>
                <p className="text-sm text-khaki-700 leading-relaxed">{q.explanation}</p>
                <p className="text-xs sm:text-sm font-semibold text-olive-950">
                  올바른 대처: {q.correctAction}
                </p>
              </article>
            ))}
          </section>
        )}
      </div>
    );
  }

  // Active Question View
  const currentQ = activeList[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctIndex;
  const sourceRef = getReferenceById(currentQ.sourceId);

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Progress */}
      <div className="flex items-center justify-between gap-3 text-xs font-semibold text-khaki-700">
        <span>{currentQ.categoryLabel}</span>
        <span className="font-mono tabular-nums">
          문제 {currentIndex + 1} / {activeList.length}
        </span>
      </div>
      <div className="h-2 rounded-full bg-khaki-200 overflow-hidden">
        <div
          className="h-full bg-olive-800 transition-all duration-200"
          style={{ width: `${((currentIndex + 1) / activeList.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <section className="bg-white border border-khaki-200 rounded-3xl p-5 sm:p-7 space-y-5">
        <h2 className="text-lg sm:text-xl font-bold text-olive-950 leading-snug">
          {currentQ.question}
        </h2>

        <div className="space-y-2.5">
          {currentQ.options.map((opt, idx) => {
            let cls =
              'bg-white border-khaki-200 text-olive-950 hover:border-olive-700 hover:bg-olive-50';
            if (isAnswered) {
              if (idx === currentQ.correctIndex) {
                cls = 'bg-olive-50 border-olive-800 text-olive-950 font-semibold';
              } else if (idx === selectedOption) {
                cls = 'bg-alert-red-bg border-alert-red text-alert-red-dark';
              } else {
                cls = 'bg-khaki-50 border-khaki-100 text-khaki-600';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full min-h-[54px] px-4 py-3 rounded-2xl border-2 text-left text-sm sm:text-base transition-colors flex items-start gap-3 ${cls}`}
              >
                <span className="font-mono text-xs font-bold mt-0.5 shrink-0 tabular-nums">
                  {idx + 1}.
                </span>
                <span className="flex-1 leading-snug">{opt}</span>
                {isAnswered && idx === currentQ.correctIndex && (
                  <CheckCircle2 className="w-5 h-5 text-olive-800 shrink-0" aria-hidden="true" />
                )}
                {isAnswered && idx === selectedOption && idx !== currentQ.correctIndex && (
                  <XCircle className="w-5 h-5 text-alert-red shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback & Explanation */}
        {isAnswered && (
          <div
            className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${
              isCorrect ? 'bg-olive-50 border-olive-600' : 'bg-alert-red-bg border-red-200'
            }`}
            role="status"
          >
            <p className={`text-base font-bold ${isCorrect ? 'text-olive-950' : 'text-alert-red-dark'}`}>
              {isCorrect ? '정답입니다.' : '오답입니다. 올바른 대처 방법을 확인하세요.'}
            </p>
            <p className="text-sm text-olive-950 leading-relaxed">{currentQ.explanation}</p>
            <p className="text-sm font-semibold text-olive-950 bg-white/80 rounded-xl p-3 border border-black/5">
              핵심 대처: {currentQ.correctAction}
            </p>
            {sourceRef && (
              <p className="text-[11px] text-khaki-700">
                근거: {sourceRef.title} · {sourceRef.organization} ({sourceRef.year})
              </p>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="h-11 px-5 rounded-xl bg-olive-800 hover:bg-olive-900 text-white text-sm font-semibold inline-flex items-center gap-1.5"
              >
                <span>{currentIndex + 1 >= activeList.length ? '결과 보기' : '다음 문제'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
