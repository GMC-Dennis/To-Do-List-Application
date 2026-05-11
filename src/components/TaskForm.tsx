import { useState, useEffect } from 'react';
import type { Task, TaskFormValues, ValidationErrors, Priority } from '../types/task';
import { validateTaskForm, isFormValid } from '../utils/validation';

interface TaskFormProps {
  editingTask: Task | null;
  onSubmit: (values: TaskFormValues) => void;
  onCancelEdit: () => void;
}

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'text-emerald-600 dark:text-emerald-400' },
  { value: 'medium', label: 'Medium', color: 'text-amber-600 dark:text-amber-400' },
  { value: 'high', label: 'High', color: 'text-rose-600 dark:text-rose-400' },
];

const EMPTY_FORM: TaskFormValues = { title: '', description: '', priority: 'medium' };

export function TaskForm({ editingTask, onSubmit, onCancelEdit }: TaskFormProps) {
  const [values, setValues] = useState<TaskFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (editingTask) {
      setValues({
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
      });
      setErrors({});
      setTouched({});
    } else {
      setValues(EMPTY_FORM);
      setErrors({});
      setTouched({});
    }
  }, [editingTask]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const updated = { ...values, [name]: value };
    setValues(updated);
    if (touched[name]) {
      setErrors(validateTaskForm(updated));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateTaskForm(values));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { title: true, description: true };
    setTouched(allTouched);
    const validationErrors = validateTaskForm(values);
    setErrors(validationErrors);
    if (!isFormValid(validationErrors)) return;
    onSubmit(values);
    setValues(EMPTY_FORM);
    setErrors({});
    setTouched({});
  };

  const formIsValid = isFormValid(validateTaskForm(values));
  const isEditing = editingTask !== null;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-4">
        {isEditing ? 'Edit Task' : 'Add New Task'}
      </h2>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
          >
            Title <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="What needs to be done?"
            aria-required="true"
            aria-describedby={errors.title ? 'title-error' : undefined}
            aria-invalid={!!errors.title}
            className={`w-full px-3 py-2 text-sm rounded-lg border bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition ${
              errors.title
                ? 'border-rose-400 focus:ring-rose-400'
                : 'border-slate-200 dark:border-slate-600 focus:ring-indigo-500'
            }`}
          />
          {errors.title && (
            <p id="title-error" role="alert" className="mt-1 text-xs text-rose-500">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
          >
            Description <span className="text-rose-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Add some details..."
            rows={3}
            aria-required="true"
            aria-describedby={errors.description ? 'description-error' : undefined}
            aria-invalid={!!errors.description}
            className={`w-full px-3 py-2 text-sm rounded-lg border bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition resize-none ${
              errors.description
                ? 'border-rose-400 focus:ring-rose-400'
                : 'border-slate-200 dark:border-slate-600 focus:ring-indigo-500'
            }`}
          />
          {errors.description && (
            <p id="description-error" role="alert" className="mt-1 text-xs text-rose-500">
              {errors.description}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="priority"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
          >
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={values.priority}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          >
            {PRIORITY_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="submit"
            disabled={!formIsValid}
            className="flex-1 sm:flex-none px-5 py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all"
          >
            {isEditing ? 'Save Changes' : 'Add Task'}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="flex-1 sm:flex-none px-5 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 transition-all"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
