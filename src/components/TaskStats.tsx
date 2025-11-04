'use client';

interface TaskStatsProps {
  total: number;
  completed: number;
  active: number;
}

export default function TaskStats({ total, completed, active }: TaskStatsProps) {
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1.5 sm:gap-x-4 text-[10px] sm:text-sm text-gray-600 items-center justify-center sm:justify-start w-full">
      <div className="flex items-center text-gray-700">
        <span className="font-semibold text-gray-800">{total}</span>
        <span className="ml-1 sm:ml-1.5 text-[10px] sm:text-xs text-gray-500">total</span>
      </div>
      <div className="flex items-center">
        <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] sm:text-xs rounded-full bg-emerald-50 text-emerald-700 font-medium">{active}</span>
        <span className="ml-1 sm:ml-1.5 text-[10px] sm:text-xs text-gray-500">active</span>
      </div>
      <div className="flex items-center">
        <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] sm:text-xs rounded-full bg-green-50 text-green-700 font-medium">{completed}</span>
        <span className="ml-1 sm:ml-1.5 text-[10px] sm:text-xs text-gray-500">completed</span>
      </div>
    </div>
  );
}

