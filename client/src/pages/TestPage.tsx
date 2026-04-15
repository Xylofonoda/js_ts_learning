import React from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchQuestions, fetchReplacementQuestion } from '../api/client';
import { CodeBlock } from '../components/CodeBlock';
import { ProgressBar } from '../components/ProgressBar';
import { TestQuestion, TestResult } from '../types';

interface TestPageProps {
  onComplete: (result: TestResult) => void;
}

const DIFFICULTY_COLORS = {
  easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
  medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
  hard: 'text-red-400 bg-red-400/10 border-red-400/30',
};

const CATEGORY_COLORS = {
  javascript: 'text-yellow-300 bg-yellow-500/10 border-yellow-500/20',
  typescript: 'text-blue-300 bg-blue-500/10 border-blue-500/20',
  react: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20',
};

export function TestPage({ onComplete }: TestPageProps) {
  const navigate = useNavigate();
  const [questions, setQuestions] = React.useState<TestQuestion[]>([]);
  const [current, setCurrent] = React.useState(0);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [showExplanation, setShowExplanation] = React.useState(false);
  const [hintsRevealed, setHintsRevealed] = React.useState<Record<number, number>>({});
  const [swapping, setSwapping] = React.useState(false);
  const startTime = React.useRef<number>(Date.now());

  React.useEffect(() => {
    fetchQuestions()
      .then(qs => {
        setQuestions(qs.map(q => ({ ...q })));
        startTime.current = Date.now();
      })
      .catch(e => setError((e as Error).message))
      .finally(() => setLoading(false));
  }, []);

  const question = questions[current] as TestQuestion | undefined;
  const answered = questions.filter(q => q.userAnswer !== undefined || q.skipped).length;
  const isAnswered = question?.userAnswer !== undefined;
  const isSkipped = question?.skipped === true;
  const isDone = isAnswered || isSkipped;
  const hintsForCurrent = hintsRevealed[current] ?? 0;

  function selectAnswer(index: number) {
    if (isDone) return;
    setQuestions(prev =>
      prev.map((q, i) =>
        i === current ? { ...q, userAnswer: index, hintsUsed: hintsForCurrent } : q
      )
    );
    setShowExplanation(true);
  }

  function goTo(index: number) {
    const q = questions[index];
    setShowExplanation(q?.userAnswer !== undefined || q?.skipped === true);
    setCurrent(index);
  }

  function handleNext() {
    setShowExplanation(false);
    if (current < questions.length - 1) {
      goTo(current + 1);
    }
  }

  function handleSkip() {
    if (isDone) return;
    setQuestions(prev =>
      prev.map((q, i) => (i === current ? { ...q, skipped: true, hintsUsed: hintsForCurrent } : q))
    );
    setShowExplanation(true);
  }

  async function handleSwap() {
    if (isDone || swapping) return;
    setSwapping(true);
    try {
      const excludeIds = questions.map(q => q.id);
      const replacement = await fetchReplacementQuestion(excludeIds);
      if (replacement) {
        setQuestions(prev => prev.map((q, i) => (i === current ? { ...replacement } : q)));
        setHintsRevealed(prev => {
          const next = { ...prev };
          delete next[current];
          return next;
        });
      }
    } catch {
      // no replacement available
    } finally {
      setSwapping(false);
    }
  }

  function revealNextHint() {
    if (hintsForCurrent >= 3 || isDone) return;
    const next = hintsForCurrent + 1;
    setHintsRevealed(prev => ({ ...prev, [current]: next }));
    setQuestions(prev =>
      prev.map((q, i) => (i === current ? { ...q, hintsUsed: next } : q))
    );
  }

  function handleSubmit() {
    const timeTakenSeconds = Math.round((Date.now() - startTime.current) / 1000);
    const cats: TestResult['categoryScores'] = {
      javascript: { correct: 0, total: 0 },
      typescript: { correct: 0, total: 0 },
      react: { correct: 0, total: 0 },
    };

    let score = 0;
    for (const q of questions) {
      cats[q.category].total++;
      if (q.userAnswer === q.correctAnswer) {
        score++;
        cats[q.category].correct++;
      }
    }

    onComplete({ questions, score, total: questions.length, categoryScores: cats, timeTakenSeconds });
    navigate('/results');
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Loading questions…</p>
        </div>
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-red-400 text-lg">Failed to load questions</p>
          <p className="text-slate-500 text-sm">{error ?? 'No questions available'}</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 rounded-lg bg-brand text-white text-sm"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const optionLabels = ['A', 'B', 'C', 'D'];
  const HINT_ICONS = ['💡', '🔍', '🎯'];
  const HINT_LABELS = ['General hint', 'Eliminate options', 'Strong clue'];

  function getHintText(q: TestQuestion, level: number): string {
    if (level === 1)
      return `This is a ${q.difficulty} ${q.category} question. Scan the code carefully for a common ${q.category} pitfall.`;
    if (level === 2) {
      const wrong = [0, 1, 2, 3].filter(i => i !== q.correctAnswer);
      return `Eliminate these two options — they are definitely wrong:\n• "${q.options[wrong[0]]}"\n• "${q.options[wrong[1]]}"`;
    }
    if (level === 3) {
      const first = q.explanation.split('. ')[0] + '.';
      return `Strong clue: ${first}`;
    }
    return '';
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-800 bg-surface/90 backdrop-blur px-4 py-3">
        <div className="max-w-5xl mx-auto">
          <ProgressBar answered={answered} total={questions.length} current={current} />
        </div>
      </header>

      {/* Question navigation dots */}
      <div className="border-b border-slate-800 bg-surface px-4 py-2">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-1">
          {(() => {
            const WINDOW = 10;
            const half = Math.floor(WINDOW / 2);
            let start = Math.max(0, current - half);
            let end = Math.min(questions.length - 1, start + WINDOW - 1);
            if (end - start < WINDOW - 1) start = Math.max(0, end - WINDOW + 1);

            const items: React.ReactNode[] = [];

            if (start > 0)
              items.push(<span key="ellipsis-left" className="text-slate-500 text-xs px-0.5 select-none">…</span>);

            for (let i = start; i <= end; i++) {
              const q = questions[i];
              items.push(
                <button
                  key={q.id}
                  onClick={() => goTo(i)}
                  title={`Question ${i + 1}`}
                  className={[
                    'w-7 h-7 rounded text-xs font-medium flex-shrink-0 transition-all',
                    i === current
                      ? 'bg-brand text-white ring-2 ring-brand/50'
                      : q.skipped
                        ? 'bg-slate-500/70 text-white'
                        : q.userAnswer !== undefined
                          ? q.userAnswer === q.correctAnswer
                            ? 'bg-emerald-600/70 text-white'
                            : 'bg-red-600/70 text-white'
                          : 'bg-slate-700 text-slate-400 hover:bg-slate-600',
                  ].join(' ')}
                >
                  {i + 1}
                </button>
              );
            }

            if (end < questions.length - 1)
              items.push(<span key="ellipsis-right" className="text-slate-500 text-xs px-0.5 select-none">…</span>);

            return items;
          })()}
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Question header */}
          <div className="flex flex-wrap items-start gap-3">
            <span className={`px-2 py-0.5 rounded-md border text-xs font-medium ${DIFFICULTY_COLORS[question.difficulty]}`}>
              {question.difficulty}
            </span>
            <span className={`px-2 py-0.5 rounded-md border text-xs font-medium ${CATEGORY_COLORS[question.category]}`}>
              {question.category}
            </span>
            <h2 className="text-white font-semibold text-base">{question.title}</h2>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">{question.description}</p>

          {/* Code */}
          <CodeBlock code={question.buggyCode} language={question.language} label="Identify the bug" />

          {/* Hint / Skip / Swap toolbar */}
          {!isDone && (
            <div className="flex flex-wrap gap-2 items-center">
              <button
                onClick={revealNextHint}
                disabled={hintsForCurrent >= 3}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-500/40
                           bg-amber-500/10 text-amber-300 text-xs font-medium hover:bg-amber-500/20
                           disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                💡 {hintsForCurrent === 0 ? 'Get hint' : hintsForCurrent >= 3 ? 'No more hints' : `Hint ${hintsForCurrent}/3`}
              </button>
              <button
                onClick={handleSkip}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-600
                           text-slate-400 text-xs font-medium hover:border-slate-400 hover:text-slate-200
                           transition-all"
              >
                ⏭ Skip question
              </button>
              <button
                onClick={handleSwap}
                disabled={swapping}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-600
                           text-slate-400 text-xs font-medium hover:border-slate-400 hover:text-slate-200
                           disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                {swapping ? '⏳ Swapping…' : '🔄 Swap question'}
              </button>
            </div>
          )}

          {/* Revealed hints */}
          {hintsForCurrent > 0 && (
            <div className="space-y-2">
              {Array.from({ length: hintsForCurrent }, (_, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3"
                >
                  <p className="text-xs font-semibold text-amber-400 mb-1">
                    {HINT_ICONS[i]} {HINT_LABELS[i]}
                  </p>
                  <p className="text-sm text-amber-200/80 leading-relaxed whitespace-pre-line">
                    {getHintText(question, i + 1)}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Options */}
          <div className="space-y-2">
            {question.options.map((opt, i) => {
              let cls = 'option-btn';
              if (isDone) {
                if (i === question.correctAnswer) cls += ' reveal-correct';
                else if (i === question.userAnswer) cls += ' wrong';
              } else if (i === question.userAnswer) {
                cls += ' selected';
              }

              return (
                <button
                  key={i}
                  className={cls}
                  onClick={() => selectAnswer(i)}
                  disabled={isDone}
                >
                  <span className="inline-block w-5 h-5 rounded bg-slate-700 text-center text-xs font-bold mr-3 leading-5">
                    {optionLabels[i]}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation panel */}
          {showExplanation && isDone && (
            <div
              className={[
                'rounded-xl border p-4 space-y-3',
                isSkipped
                  ? 'border-slate-500/40 bg-slate-500/5'
                  : question.userAnswer === question.correctAnswer
                    ? 'border-emerald-500/40 bg-emerald-500/5'
                    : 'border-red-500/40 bg-red-500/5',
              ].join(' ')}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">
                  {isSkipped ? '⏭' : question.userAnswer === question.correctAnswer ? '✅' : '❌'}
                </span>
                <span className="font-semibold text-sm text-white">
                  {isSkipped
                    ? 'Skipped — the correct answer was:'
                    : question.userAnswer === question.correctAnswer
                      ? 'Correct!'
                      : 'Incorrect'}
                </span>
              </div>
              {isSkipped && (
                <p className="text-sm font-medium text-emerald-300">
                  ✓ {question.options[question.correctAnswer]}
                </p>
              )}
              <p className="text-slate-300 text-sm leading-relaxed">{question.explanation}</p>
              <div>
                <p className="text-xs text-slate-500 mb-1 font-medium">Fixed code:</p>
                <CodeBlock code={question.correctCode} language={question.language} />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              className="px-4 py-2 rounded-lg border border-slate-700 text-sm text-slate-300
                         hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              ← Previous
            </button>

            <div className="flex items-center gap-3">
              {current < questions.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="px-5 py-2 rounded-lg bg-brand hover:bg-brand-light text-white text-sm font-medium transition-all"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-all"
                >
                  Finish Test ✓
                </button>
              )}
            </div>
          </div>

          {/* Submit anytime */}
          {answered > 0 && current < questions.length - 1 && (
            <div className="text-center pb-4">
              <button
                onClick={handleSubmit}
                className="text-xs text-slate-500 hover:text-slate-300 underline transition-colors"
              >
                Submit now with {answered}/{questions.length} answered
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
