'use client';

interface TaskStatsProps {
  total: number;
  completed: number;
  active: number;
}

export default function TaskStats({ total, completed, active }: TaskStatsProps) {
  return (
    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-300 items-center">
      <div className="text-sm text-gray-700 dark:text-gray-200">
        <span className="font-semibold text-gray-800 dark:text-gray-100">{total}</span>
        <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">total</span>
      </div>
      <div className="text-sm">
  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-800/40 dark:text-emerald-200 font-semibold">{active}</span>
        <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">active</span>
      </div>
      <div className="text-sm">
        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-green-50 text-green-700 dark:bg-green-800/40 dark:text-green-200 font-semibold">{completed}</span>
        <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">completed</span>
      </div>
    </div>
  );
}

