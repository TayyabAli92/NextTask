'use client';

import { useState, useEffect } from 'react';
import { Todo, FilterType } from '@/types/todo';

const STORAGE_KEY = 'smart-todo-todos';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Load todos from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          setTodos(JSON.parse(stored));
        } catch (error) {
          console.error('Failed to load todos from localStorage:', error);
        }
      }
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
  }, [todos]);

  type AddPayload =
    | string
    | {
        text: string;
        dueDate?: number | null;
        priority?: 'low' | 'medium' | 'high';
        tags?: string[];
      };

  const addTodo = (payload: AddPayload) => {
    const text = typeof payload === 'string' ? payload : payload.text;
    if (text.trim()) {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
        createdAt: Date.now(),
        dueDate: typeof payload === 'string' ? null : payload.dueDate ?? null,
        priority: typeof payload === 'string' ? 'medium' : payload.priority ?? 'medium',
        tags: typeof payload === 'string' ? [] : payload.tags ?? [],
      };
      setTodos((prev) => [newTodo, ...prev]);
    }
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const updateTodo = (
    id: string,
    payload: string | Partial<Pick<Todo, 'text' | 'dueDate' | 'priority' | 'tags'>>
  ) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo;
        if (typeof payload === 'string') {
          return { ...todo, text: payload.trim() };
        }
        const updated: Todo = {
          ...todo,
          ...(payload.text !== undefined ? { text: payload.text.trim() } : {}),
          ...(payload.dueDate !== undefined ? { dueDate: payload.dueDate } : {}),
          ...(payload.priority !== undefined ? { priority: payload.priority } : {}),
          ...(payload.tags !== undefined ? { tags: payload.tags } : {}),
        };
        return updated;
      })
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Filter and search todos
  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  const stats = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    active: todos.filter((t) => !t.completed).length,
  };

  return {
    todos: filteredTodos,
    stats,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
  };
}

