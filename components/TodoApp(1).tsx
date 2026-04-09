'use client';
// components/TodoApp.tsx
import { useState, useEffect, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Task, Filter, Category, Priority } from '@/lib/types';
import { loadTasks, saveTasks } from '@/lib/storage';
import Header from './Header';
import StatsBar from './StatsBar';
import FilterBar from './FilterBar';
import TaskList from './TaskList';
import AddTaskModal from './AddTaskModal';
import styles from './TodoApp.module.css';

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTasks(loadTasks());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveTasks(tasks);
  }, [tasks, mounted]);

  // keyboard shortcut: N to add
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'n' && !e.metaKey && !e.ctrlKey &&
          !(e.target instanceof HTMLInputElement) &&
          !(e.target instanceof HTMLTextAreaElement)) {
        setShowAdd(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const filtered = useMemo(() => {
    let result = tasks;
    if (filter === 'active') result = result.filter(t => !t.completed);
    if (filter === 'completed') result = result.filter(t => t.completed);
    if (category !== 'all') result = result.filter(t => t.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
      );
    }
    return [...result].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      const pOrder = { high: 0, medium: 1, low: 2 };
      if (a.priority !== b.priority) return pOrder[a.priority] - pOrder[b.priority];
      if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [tasks, filter, category, search]);

  const addTask = (data: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const task: Task = { ...data, id: uuidv4(), createdAt: new Date().toISOString(), completed: false };
    setTasks(prev => [task, ...prev]);
    setShowAdd(false);
  };

  const updateTask = (updated: Task) => {
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
    setEditTask(null);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !t.completed));
  };

  const stats = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  if (!mounted) return null;

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <Header
          search={search}
          onSearch={setSearch}
          onAdd={() => setShowAdd(true)}
        />
        <StatsBar stats={stats} onClearCompleted={clearCompleted} />
        <FilterBar
          filter={filter}
          category={category}
          onFilter={setFilter}
          onCategory={setCategory}
        />
        <TaskList
          tasks={filtered}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={setEditTask}
        />
      </div>

      {(showAdd || editTask) && (
        <AddTaskModal
          task={editTask}
          onSave={(data) => {
            if (editTask) {
              updateTask(data as Task);
            } else {
              addTask(data as Omit<Task, 'id' | 'createdAt' | 'completed'>);
            }
          }}
          onClose={() => { setShowAdd(false); setEditTask(null); }}
        />
      )}
    </div>
  );
}
