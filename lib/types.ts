// lib/types.ts
export type Priority = 'low' | 'medium' | 'high';
export type Category = 'personal' | 'work' | 'shopping' | 'health' | 'other';
export type Filter = 'all' | 'active' | 'completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate: string | null; // ISO date string
  createdAt: string;
}
