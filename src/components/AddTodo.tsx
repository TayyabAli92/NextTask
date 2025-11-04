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
      <div className="flex flex-col gap-2">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="flex-1 min-w-0 order-1 sm:order-1">
            <label className="sr-only">Add task</label>
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Add a new task..."
                className="w-full h-[42px] sm:h-[46px] text-sm sm:text-base pl-3 sm:pl-4 pr-12 rounded-xl border border-transparent bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all shadow-sm"
              />
              <div className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 hidden sm:block">
                <span className="inline-flex items-center gap-1.5">
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">{priority}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="order-3 sm:order-2 sm:ml-2 sm:shrink-0 self-start sm:self-center">
            <button
              type="submit"
              className="h-[42px] sm:h-[46px] inline-flex items-center justify-center gap-2 px-3 sm:px-4 bg-gradient-to-r from-emerald-400 to-violet-500 hover:from-emerald-500 hover:to-violet-600 text-white text-sm rounded-xl font-medium shadow-sm hover:shadow-md transition-all min-w-[64px] max-w-[110px]"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Task</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 order-2 sm:order-3">
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-32 h-[38px] sm:h-[42px] px-2 sm:px-3 rounded-md border border-gray-200 bg-white/90 text-gray-800 text-xs sm:text-sm"
            aria-label="Due date"
          />
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="Tags (comma separated)"
            className="h-[38px] sm:h-[42px] px-2 sm:px-3 rounded-md border border-gray-200 bg-white/90 text-gray-800 text-xs sm:text-sm flex-1"
            aria-label="Tags"
          />
        </div>
      </div>
    </form>
  );
}

