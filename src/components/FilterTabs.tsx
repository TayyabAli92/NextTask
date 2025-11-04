'use client';

import { FilterType } from '@/types/todo';

interface FilterTabsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export default function FilterTabs({ currentFilter, onFilterChange }: FilterTabsProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="flex gap-1.5 sm:gap-2 bg-transparent p-0.5 sm:p-1 rounded-lg">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`flex-1 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all border ${
            currentFilter === filter.value
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
              : 'bg-white/60 text-gray-700 border-transparent hover:scale-[1.01] active:scale-[0.99]'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

