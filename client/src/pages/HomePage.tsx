import React from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchQuestionCount } from '../api/client';

const BADGES = [
  { label: 'JavaScript', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
  { label: 'TypeScript', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
  { label: 'React', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
];

export function HomePage() {
  const navigate = useNavigate();
  const [questionCount, setQuestionCount] = React.useState<number | null>(null);

  React.useEffect(() => {
    fetchQuestionCount().then(setQuestionCount).catch(() => setQuestionCount(0));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      {/* Hero */}
      <div className="text-center max-w-xl w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand/40 bg-brand/10 text-brand-light text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
          Personal Code Review Practice
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
          JS / TS{' '}
          <span className="text-brand">Code Review</span>{' '}
          Quiz
        </h1>

        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          50 randomised questions — spot the bug, pick the fix, level up your code review skills.
        </p>

        {/* Category badges */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {BADGES.map(b => (
            <span
              key={b.label}
              className={`px-3 py-1 rounded-full text-xs font-medium border ${b.color}`}
            >
              {b.label}
            </span>
          ))}
        </div>

        {/* Stats row */}
        <div className="flex justify-center gap-8 mb-10 text-center">
          <div>
            <p className="text-2xl font-bold text-white">50</p>
            <p className="text-xs text-slate-500 mt-0.5">Questions per test</p>
          </div>
          <div className="w-px bg-slate-700" />
          <div>
            <p className="text-2xl font-bold text-white">
              {questionCount === null ? '…' : questionCount}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">In question pool</p>
          </div>
          <div className="w-px bg-slate-700" />
          <div>
            <p className="text-2xl font-bold text-white">3</p>
            <p className="text-xs text-slate-500 mt-0.5">Categories</p>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate('/test')}
          className="px-8 py-4 rounded-xl bg-brand hover:bg-brand-light active:bg-brand-dark
                     font-semibold text-white text-lg transition-all duration-150
                     shadow-lg shadow-brand/30 hover:shadow-brand/50 hover:-translate-y-0.5"
        >
          Start Test →
        </button>

        <p className="mt-4 text-xs text-slate-600">
          Questions are shuffled randomly each time
        </p>
      </div>

      {/* Feature cards */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full">
        {[
          {
            icon: '🐛',
            title: 'Real bugs',
            desc: 'Actual code with realistic mistakes — closures, type coercion, hooks rules.',
          },
          {
            icon: '⚡',
            title: 'Instant feedback',
            desc: 'Detailed explanations after every question. See the correct fix immediately.',
          },
          {
            icon: '🤖',
            title: 'AI regeneration',
            desc: 'Finished the pool? Generate 60 fresh questions via OpenAI with one click.',
          },
        ].map(f => (
          <div
            key={f.title}
            className="p-5 rounded-xl border border-slate-700 bg-surface-card"
          >
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="font-semibold text-white text-sm mb-1">{f.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
