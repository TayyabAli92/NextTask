'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Edit2, Check, X } from 'lucide-react';
import { Todo } from '@/types/todo';
import { formatTimeAgo } from '@/utils/formatTime';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);
  const isButtonClickRef = useRef(false);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    setEditText(todo.text);
  }, [todo.text]);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText);
      setIsEditing(false);
    } else {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleBlur = () => {
    // Use setTimeout to allow button clicks to register first
    setTimeout(() => {
      if (!isButtonClickRef.current) {
        handleSave();
      }
      isButtonClickRef.current = false;
    }, 200);
  };

  const handleButtonClick = (handler: () => void) => {
    isButtonClickRef.current = true;
    handler();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      layout
      className="bg-white/90 dark:bg-gray-800/70 rounded-xl p-4 shadow-md border border-gray-200/40 dark:border-gray-700/40 hover:shadow-lg transition-shadow hover:scale-[1.005]"
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(todo.id)}
          className={`mt-1 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
            todo.completed
              ? 'bg-emerald-500 border-emerald-500'
              : 'border-gray-300 dark:border-gray-600 hover:border-emerald-500'
          }`}
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {todo.completed && <Check size={14} className="text-white" />}
        </button>

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex gap-2">
                <input
                ref={inputRef}
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                className="flex-1 px-2 py-1 rounded border border-emerald-500 dark:border-emerald-400 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleButtonClick(handleSave)}
                className="p-1 text-green-600 hover:text-green-700 dark:text-green-400"
                aria-label="Save"
              >
                <Check size={18} />
              </button>
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleButtonClick(handleCancel)}
                className="p-1 text-red-600 hover:text-red-700 dark:text-red-400"
                aria-label="Cancel"
              >
                <X size={18} />
              </button>
            </div>
          ) : (
            <>
              <p
                className={`text-gray-800 dark:text-gray-100 ${
                  todo.completed ? 'line-through text-gray-500 dark:text-gray-500' : ''
                }`}
              >
                {todo.text}
              </p>

              <div className="flex items-center gap-3 mt-1">
                {/* Priority badge */}
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full uppercase tracking-wide ${
                    todo.priority === 'high'
                      ? 'bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-300'
                      : todo.priority === 'low'
                      ? 'bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-300'
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-800 dark:text-yellow-300'
                  }`}
                >
                  {todo.priority ?? 'medium'}
                </span>

                {/* Due date */}
                {todo.dueDate ? (
                  <span className={`text-xs ${
                    todo.dueDate < Date.now() && !todo.completed
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                  >
                    Due {new Date(todo.dueDate).toLocaleDateString()}
                  </span>
                ) : (
                  <span className="text-xs text-gray-400">No due date</span>
                )}

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {formatTimeAgo(todo.createdAt)}
                </p>
              </div>
            </>
          )}
        </div>

        {!isEditing && (
    <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 text-gray-600 hover:text-emerald-600 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors rounded"
                  aria-label="Edit todo"
                >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
                  className="p-2 text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors rounded"
              aria-label="Delete todo"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

