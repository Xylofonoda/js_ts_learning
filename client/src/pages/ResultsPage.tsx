import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CodeBlock } from '../components/CodeBlock';
import { TestResult } from '../types';
import { reseedQuestions } from '../api/client';

interface ResultsPageProps {
  result: TestResult;
  onRetake: () => void;
}

function grade(pct: number): { label: string; color: string } {
  if (pct >= 90) return { label: 'A', color: 'text-emerald-400' };
  if (pct >= 80) return { label: 'B', color: 'text-lime-400' };
  if (pct >= 70) return { label: 'C', color: 'text-yellow-400' };
  if (pct >= 60) return { label: 'D', color: 'text-orange-400' };
  return { label: 'F', color: 'text-red-400' };
}

function fmtTime(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

const CATEGORY_LABELS: Record<string, string> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  react: 'React',
};

export function ResultsPage({ result, onRetake }: ResultsPageProps) {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = React.useState<number | null>(null);
  const [reseeding, setReseeding] = React.useState(false);
  const [reseedMsg, setReseedMsg] = React.useState<string | null>(null);

  const pct = Math.round((result.score / result.total) * 100);
  const { label: gradeLabel, color: gradeColor } = grade(pct);

  async function handleReseed() {
    setReseeding(true);
    setReseedMsg(null);
    try {
      const res = await reseedQuestions();
      setReseedMsg(res.success ? `✅ Generated ${res.count} new questions!` : `❌ ${res.message}`);
    } catch {
      setReseedMsg('❌ Network error — is the server running?');
    } finally {
      setReseeding(false);
    }
  }

  function handleRetake() {
    onRetake();
    navigate('/test');
  }

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Score card */}
        <div className="rounded-2xl border border-slate-700 bg-surface-card p-8 text-center">
          <p className="text-slate-400 text-sm mb-1">Your Score</p>
          <div className="flex items-end justify-center gap-3 mb-2">
            <span className="text-6xl font-bold text-white">
              {result.score}
              <span className="text-3xl text-slate-500">/{result.total}</span>
            </span>
            <span className={`text-5xl font-bold ${gradeColor}`}>{gradeLabel}</span>
          </div>
          <p className="text-2xl font-semibold text-slate-300 mb-4">{pct}%</p>
          <p className="text-slate-500 text-sm">Completed in {fmtTime(result.timeTakenSeconds)}</p>
        </div>

        {/* Category breakdown */}
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(result.categoryScores).map(([cat, s]) => {
            const catPct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
            return (
              <div
                key={cat}
                className="rounded-xl border border-slate-700 bg-surface-card p-4 text-center"
              >
                <p className="text-xs text-slate-500 mb-1">{CATEGORY_LABELS[cat]}</p>
                <p className="text-xl font-bold text-white">
                  {s.correct}
                  <span className="text-slate-500 text-sm">/{s.total}</span>
                </p>
                <div className="mt-2 h-1.5 rounded-full bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand transition-all"
                    style={{ width: `${catPct}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1">{catPct}%</p>
              </div>
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleRetake}
            className="flex-1 px-6 py-3 rounded-xl bg-brand hover:bg-brand-light text-white font-semibold transition-all"
          >
            Retake Test
          </button>
          <button
            onClick={handleReseed}
            disabled={reseeding}
            className="flex-1 px-6 py-3 rounded-xl border border-slate-600 hover:border-slate-400
                       text-slate-300 hover:text-white text-sm font-medium transition-all disabled:opacity-50"
          >
            {reseeding ? 'Generating…' : '🤖 Generate New Questions (AI)'}
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 rounded-xl border border-slate-700 hover:border-slate-500
                       text-slate-400 hover:text-white text-sm transition-all"
          >
            Home
          </button>
        </div>

        {reseedMsg && (
          <p className="text-center text-sm text-slate-300 bg-surface-card border border-slate-700 rounded-lg px-4 py-3">
            {reseedMsg}
          </p>
        )}

        {/* Per-question review */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Question Review</h2>
          <div className="space-y-3">
            {result.questions.map((q, i) => {
              const correct = q.userAnswer === q.correctAnswer;
              const skipped = q.skipped === true;
              const unanswered = q.userAnswer === undefined && !skipped;
              const expanded = expandedId === q.id;

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-700 bg-surface-card overflow-hidden"
                >
                  <button
                    className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-surface-hover transition-colors"
                    onClick={() => setExpandedId(expanded ? null : q.id)}
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                                     bg-slate-700 text-slate-400">
                      {i + 1}
                    </span>
                    <span className="flex-shrink-0 text-base">
                      {skipped ? '⏭' : unanswered ? '⬜' : correct ? '✅' : '❌'}
                    </span>
                    <span className="flex-1 text-sm text-white truncate">{q.title}</span>
                    <span className="flex-shrink-0 text-xs text-slate-500 capitalize">{q.category}</span>
                    {(q.hintsUsed ?? 0) > 0 && (
                      <span className="flex-shrink-0 text-xs text-amber-500" title="Hints used">
                        💡{q.hintsUsed}
                      </span>
                    )}
                    <span className="flex-shrink-0 text-slate-500 text-xs">{expanded ? '▲' : '▼'}</span>
                  </button>

                  {expanded && (
                    <div className="px-4 pb-4 space-y-4 border-t border-slate-700 pt-4">
                      <p className="text-sm text-slate-300">{q.description}</p>

                      <CodeBlock code={q.buggyCode} language={q.language} label="Buggy code" />

                      {/* Answer comparison */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-lg border border-slate-700 p-3">
                          <p className="text-xs text-slate-500 mb-1">Your answer</p>
                          <p className={`text-sm font-medium ${unanswered || skipped ? 'text-slate-500' : correct ? 'text-emerald-400' : 'text-red-400'}`}>
                            {skipped
                              ? 'Skipped'
                              : unanswered
                                ? 'Not answered'
                                : q.options[q.userAnswer!]}
                          </p>
                        </div>
                        <div className="rounded-lg border border-emerald-500/30 p-3 bg-emerald-500/5">
                          <p className="text-xs text-slate-500 mb-1">Correct answer</p>
                          <p className="text-sm font-medium text-emerald-400">
                            {q.options[q.correctAnswer]}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-3">
                        <p className="text-xs text-slate-500 mb-1 font-medium">Explanation</p>
                        <p className="text-sm text-slate-300 leading-relaxed">{q.explanation}</p>
                      </div>

                      <CodeBlock code={q.correctCode} language={q.language} label="Correct code" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
