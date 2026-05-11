export type Priority = 'low' | 'medium' | 'high';

export type FilterType = 'all' | 'active' | 'completed';

export type SortType = 'newest' | 'oldest' | 'priority';

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: number;
  priority: Priority;
}

export interface TaskFormValues {
  title: string;
  description: string;
  priority: Priority;
}

export interface ValidationErrors {
  title?: string;
  description?: string;
}
