import type { FilterType } from '../types/task';

interface EmptyStateProps {
  filter: FilterType;
  searchQuery: string;
}

export function EmptyState({ filter, searchQuery }: EmptyStateProps) {
  const getMessage = () => {
    if (searchQuery.trim()) {
      return {
        title: 'No results found',
        subtitle: `No tasks match "${searchQuery}". Try a different search term.`,
      };
    }
    if (filter === 'active') {
      return {
        title: 'No active tasks',
        subtitle: 'All your tasks are completed. Add a new one to get started.',
      };
    }
    if (filter === 'completed') {
      return {
        title: 'No completed tasks',
        subtitle: 'Complete a task and it will appear here.',
      };
    }
    return {
      title: 'No tasks yet',
      subtitle: 'Add your first task using the form above to get started.',
    };
  };

  const { title, subtitle } = getMessage();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
        <svg
          className="w-8 h-8 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-1">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
        {subtitle}
      </p>
    </div>
  );
}
