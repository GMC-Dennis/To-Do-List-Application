import { useState, useMemo } from 'react';
import type { Task, TaskFormValues, FilterType, SortType } from './types/task';
import { useLocalStorage } from './hooks/useLocalStorage';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('todo-tasks', []);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('newest');
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddOrUpdate = (values: TaskFormValues) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id
            ? { ...t, title: values.title, description: values.description, priority: values.priority }
            : t
        )
      );
      setEditingTask(null);
    } else {
      const newTask: Task = {
        id: generateId(),
        title: values.title,
        description: values.description,
        priority: values.priority,
        completed: false,
        createdAt: Date.now(),
      };
      setTasks((prev) => [newTask, ...prev]);
    }
  };

  const handleToggle = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask?.id === id) setEditingTask(null);
  };

  const handleClearCompleted = () => {
    if (window.confirm('Remove all completed tasks? This cannot be undone.')) {
      setTasks((prev) => prev.filter((t) => !t.completed));
    }
  };

  const handleCancelEdit = () => setEditingTask(null);

  const filteredAndSorted = useMemo(() => {
    let result = tasks;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );
    }

    if (filter === 'active') result = result.filter((t) => !t.completed);
    if (filter === 'completed') result = result.filter((t) => t.completed);

    return [...result].sort((a, b) => {
      if (sort === 'newest') return b.createdAt - a.createdAt;
      if (sort === 'oldest') return a.createdAt - b.createdAt;
      return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    });
  }, [tasks, filter, sort, searchQuery]);

  const activeCount = useMemo(() => tasks.filter((t) => !t.completed).length, [tasks]);
  const completedCount = useMemo(() => tasks.filter((t) => t.completed).length, [tasks]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            My Tasks
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {activeCount === 0
              ? 'All caught up!'
              : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`}
          </p>
        </header>

        <div className="space-y-4">
          <TaskForm
            editingTask={editingTask}
            onSubmit={handleAddOrUpdate}
            onCancelEdit={handleCancelEdit}
          />

          <FilterBar
            filter={filter}
            sort={sort}
            searchQuery={searchQuery}
            totalCount={tasks.length}
            activeCount={activeCount}
            completedCount={completedCount}
            onFilterChange={setFilter}
            onSortChange={setSort}
            onSearchChange={setSearchQuery}
            onClearCompleted={handleClearCompleted}
          />

          <TaskList
            tasks={filteredAndSorted}
            filter={filter}
            searchQuery={searchQuery}
            onToggle={handleToggle}
            onEdit={setEditingTask}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}
