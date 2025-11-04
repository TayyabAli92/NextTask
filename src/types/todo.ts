export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  dueDate?: number | null;
  priority?: 'low' | 'medium' | 'high';
  tags?: string[];
}

export type FilterType = 'all' | 'active' | 'completed';

