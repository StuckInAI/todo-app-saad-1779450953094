import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const PRIORITY_STYLES: Record<string, string> = {
  low: 'border-l-4 border-emerald-400',
  medium: 'border-l-4 border-amber-400',
  high: 'border-l-4 border-red-400',
};

const PRIORITY_BADGE: Record<string, string> = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-red-100 text-red-700',
};

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleSave() {
    onEdit(todo.id, editText);
    setEditing(false);
  }

  function handleCancel() {
    setEditText(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  }

  return (
    <li
      className={clsx(
        'bg-white rounded-xl shadow-sm flex items-center gap-3 px-4 py-3 group transition-all hover:shadow-md',
        PRIORITY_STYLES[todo.priority]
      )}
    >
      {/* Checkbox */}
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition',
          todo.completed
            ? 'bg-indigo-600 border-indigo-600'
            : 'border-slate-300 hover:border-indigo-400'
        )}
        aria-label="Toggle complete"
      >
        {todo.completed && <Check size={11} strokeWidth={3} className="text-white" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            autoFocus
            type="text"
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEditText(e.target.value)
            }
            onKeyDown={handleKeyDown}
            className="w-full bg-slate-50 border border-indigo-300 rounded-lg px-2 py-0.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-indigo-400"
          />
        ) : (
          <span
            className={clsx(
              'text-sm block truncate',
              todo.completed ? 'line-through text-slate-400' : 'text-slate-700'
            )}
          >
            {todo.text}
          </span>
        )}

        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className={clsx(
              'text-xs px-1.5 py-0.5 rounded font-medium',
              PRIORITY_BADGE[todo.priority]
            )}
          >
            {todo.priority}
          </span>
          <span className="text-xs text-slate-400">{todo.category}</span>
          <span className="text-xs text-slate-300">
            {new Date(todo.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
        {editing ? (
          <>
            <button
              type="button"
              onClick={handleSave}
              className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition"
              aria-label="Save"
            >
              <Check size={14} />
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition"
              aria-label="Cancel"
            >
              <X size={14} />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setEditText(todo.text);
                setEditing(true);
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
              aria-label="Edit"
            >
              <Pencil size={14} />
            </button>
            <button
              type="button"
              onClick={() => onDelete(todo.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
              aria-label="Delete"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
