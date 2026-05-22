type StatsBarProps = {
  activeCount: number;
  completedCount: number;
  totalCount: number;
};

export default function StatsBar({
  activeCount,
  completedCount,
  totalCount,
}: StatsBarProps) {
  const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-4 mb-4">
      <div className="flex justify-between text-sm text-slate-500 mb-2">
        <span>
          <span className="font-semibold text-indigo-600">{activeCount}</span> remaining
        </span>
        <span>
          <span className="font-semibold text-emerald-600">{completedCount}</span> done
        </span>
        <span>
          <span className="font-semibold text-slate-700">{totalCount}</span> total
        </span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2">
        <div
          className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-right text-xs text-slate-400 mt-1">{percent}% complete</p>
    </div>
  );
}
