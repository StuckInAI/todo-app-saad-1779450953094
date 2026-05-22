import clsx from 'clsx';
import { Trash2 } from 'lucide-react';
import { FilterStatus } from '@/types';

type FilterBarProps = {
  filter: FilterStatus;
  setFilter: (f: FilterStatus) => void;
  categoryFilter: string;
  setCategoryFilter: (c: string) => void;
  categories: string[];
  completedCount: number;
  onClearCompleted: () => void;
};

const STATUS_FILTERS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function FilterBar({
  filter,
  setFilter,
  categoryFilter,
  setCategoryFilter,
  categories,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      {/* Status filters */}
      <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            className={clsx(
              'px-3 py-1.5 text-xs font-medium transition',
              filter === f.value
                ? 'bg-indigo-600 text-white'
                : 'text-slate-500 hover:bg-slate-50'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Category filter */}
      {categories.length > 1 && (
        <select
          value={categoryFilter}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setCategoryFilter(e.target.value)
          }
          className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-600 outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm cursor-pointer"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? 'All Categories' : c}
            </option>
          ))}
        </select>
      )}

      {/* Clear completed */}
      {completedCount > 0 && (
        <button
          type="button"
          onClick={onClearCompleted}
          className="ml-auto flex items-center gap-1.5 text-xs text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-100 px-3 py-1.5 rounded-xl transition"
        >
          <Trash2 size={12} />
          Clear {completedCount} completed
        </button>
      )}
    </div>
  );
}
