interface ProgressBarProps {
  answered: number;
  total: number;
  current: number;
}

export function ProgressBar({ answered, total, current }: ProgressBarProps) {
  const pct = Math.round((answered / total) * 100);
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-slate-400 whitespace-nowrap">
        Q {current + 1} / {total}
      </span>
      <div className="flex-1 h-2 rounded-full bg-slate-700 overflow-hidden">
        <div
          className="h-full rounded-full bg-brand transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-sm text-slate-400 whitespace-nowrap">{answered} answered</span>
    </div>
  );
}
