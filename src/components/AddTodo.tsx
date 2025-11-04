'use client';

import { useState, FormEvent } from 'react';
import { Plus } from 'lucide-react';

interface AddTodoProps {
  onAdd: (
    payload:
      | string
      | {
          text: string;
          dueDate?: number | null;
          priority?: 'low' | 'medium' | 'high';
          tags?: string[];
        }
  ) => void;
}

export default function AddTodo({ onAdd }: AddTodoProps) {
  const [input, setInput] = useState('');
  const [dueDate, setDueDate] = useState<string>('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [tags, setTags] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      const payload = {
        text: input.trim(),
        dueDate: dueDate ? new Date(dueDate).getTime() : null,
        priority,
        tags: tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };
      onAdd(payload);
      setInput('');
      setDueDate('');
      setPriority('medium');
      setTags('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-3 flex-col sm:flex-row items-center">
        <div className="flex-1 w-full">
          <label className="sr-only">Add task</label>
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Add a new task..."
              className="w-full pl-4 pr-12 py-3 rounded-xl border border-transparent bg-white/90 dark:bg-gray-700/60 text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all shadow-sm"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 dark:text-gray-300 hidden sm:block">
              <span className="inline-flex items-center gap-2">
                <span className="text-xxs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">{priority}</span>
              </span>
            </div>
          </div>
          <div className="flex gap-2 mt-2">
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-700/60 text-gray-800 dark:text-gray-100 text-sm"
              aria-label="Due date"
            />
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="tags (comma separated)"
              className="px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white/90 dark:bg-gray-700/60 text-gray-800 dark:text-gray-100 text-sm flex-1"
              aria-label="Tags"
            />
          </div>
        </div>

        <div className="shrink-0">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-400 to-violet-500 hover:from-emerald-500 hover:to-violet-600 text-white rounded-xl font-semibold shadow-lg transform hover:-translate-y-0.5 transition-all"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </form>
  );
}

