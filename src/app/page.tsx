'use client';

import { useTodos } from '@/hooks/useTodos';
import { useTheme } from '@/hooks/useTheme';
import AddTodo from '@/components/AddTodo';
import TodoList from '@/components/TodoList';
import FilterTabs from '@/components/FilterTabs';
import SearchBar from '@/components/SearchBar';
import TaskStats from '@/components/TaskStats';
// ThemeToggle removed — dark mode disabled

export default function Home() {
  const {
    todos,
    stats,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
  } = useTodos();

  const { theme, toggleTheme, mounted } = useTheme();

  // Prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-950 via-amber-50 to-white transition-colors duration-100">
      <div className="max-w-lg mx-auto px-4 py-10 sm:py-16">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black mb-2">
            NextTask
          </h1>
          <p className="text-gray-950 dark:text-gray-800">
            Your intelligent task manager
          </p>
        </div>

  {/* Main Card */}
  <div className="bg-white/80 dark:bg-gray-800/70 border border-gray-200/50 dark:border-gray-700/50 rounded-3xl shadow-2xl p-6 space-y-6 backdrop-blur-sm">
          {/* Add Todo */}
          <AddTodo onAdd={addTodo} />

          {/* Search Bar */}
          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          {/* Filter Tabs */}
          <FilterTabs currentFilter={filter} onFilterChange={setFilter} />

          {/* Todo List */}
          <div className="min-h-[200px]">
            <TodoList
              todos={todos}
              onToggle={toggleTodo}
              onUpdate={updateTodo}
              onDelete={deleteTodo}
            />
          </div>

          {/* Footer with Stats and Theme Toggle */}
          <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <TaskStats
              total={stats.total}
              completed={stats.completed}
              active={stats.active}
            />
            <div className="text-sm text-gray-500">Light mode</div>
          </div>
        </div>
      </div>
    </div>
  );
}
