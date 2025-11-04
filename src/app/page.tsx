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
      <div className="w-full max-w-lg mx-auto px-3 sm:px-4 py-4 sm:py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-1 sm:mb-2 tracking-tight">
            NextTask
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-600">
            Your intelligent task manager
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 border w-auto border-gray-200/50 rounded-xl sm:rounded-2xl md:rounded-3xl shadow-lg sm:shadow-xl md:shadow-2xl p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4 md:space-y-6 backdrop-blur-sm">
          {/* Add Todo */}
          <AddTodo onAdd={addTodo} />

          {/* Search Bar */}
          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          {/* Filter Tabs */}
          <FilterTabs currentFilter={filter} onFilterChange={setFilter} />

          {/* Todo List */}
          <div className="min-h-[160px] sm:min-h-[180px] md:min-h-[200px]">
            <TodoList
              todos={todos}
              onToggle={toggleTodo}
              onUpdate={updateTodo}
              onDelete={deleteTodo}
            />
          </div>

          {/* Footer with Stats */}
          <div className="pt-2 sm:pt-3 md:pt-4 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-3">
            <TaskStats
              total={stats.total}
              completed={stats.completed}
              active={stats.active}
            />
            <div className="text-[10px] sm:text-xs text-gray-500">Light mode</div>
          </div>
        </div>
      </div>
    </div>
  );
}
