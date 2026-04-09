'use client';
// components/AddTaskModal.tsx
import { useState, useEffect, useRef } from 'react';
import { Task, Priority, Category } from '@/lib/types';
import styles from './AddTaskModal.module.css';

interface Props {
  task: Task | null;
  onSave: (data: Task | Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  onClose: () => void;
}

const PRIORITIES: { value: Priority; label: string; desc: string }[] = [
  { value: 'high',   label: 'High',   desc: 'Urgent' },
  { value: 'medium', label: 'Medium', desc: 'Normal' },
  { value: 'low',    label: 'Low',    desc: 'Someday' },
];

const CATEGORIES: { value: Category; label: string; icon: string }[] = [
  { value: 'personal', label: 'Personal', icon: '◉' },
  { value: 'work',     label: 'Work',     icon: '◆' },
  { value: 'shopping', label: 'Shopping', icon: '◑' },
  { value: 'health',   label: 'Health',   icon: '◍' },
  { value: 'other',    label: 'Other',    icon: '◌' },
];

export default function AddTaskModal({ task, onSave, onClose }: Props) {
  const isEdit = Boolean(task);
  const titleRef = useRef<HTMLInputElement>(null);

  const [title, setTitle]         = useState(task?.title ?? '');
  const [desc, setDesc]           = useState(task?.description ?? '');
  const [priority, setPriority]   = useState<Priority>(task?.priority ?? 'medium');
  const [category, setCategory]   = useState<Category>(task?.category ?? 'personal');
  const [dueDate, setDueDate]     = useState(task?.dueDate ?? '');
  const [error, setError]         = useState('');

  useEffect(() => {
    titleRef.current?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleSave = () => {
    if (!title.trim()) { setError('Title is required'); return; }
    const data = {
      title: title.trim(),
      description: desc.trim(),
      priority,
      category,
      dueDate: dueDate || null,
    };
    if (isEdit && task) {
      onSave({ ...task, ...data });
    } else {
      onSave(data);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSave();
  };

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`${styles.modal} slide-down`} onKeyDown={handleKey}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>{isEdit ? 'Edit Task' : 'New Task'}</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          {/* Title */}
          <div className={styles.field}>
            <label className={styles.label}>What needs to be done? *</label>
            <input
              ref={titleRef}
              className={`${styles.input} ${error ? styles.inputError : ''}`}
              type="text"
              value={title}
              onChange={e => { setTitle(e.target.value); setError(''); }}
              placeholder="e.g. Buy groceries, Finish report…"
              maxLength={120}
            />
            {error && <span className={styles.error}>{error}</span>}
          </div>

          {/* Description */}
          <div className={styles.field}>
            <label className={styles.label}>Description <span className={styles.optional}>(optional)</span></label>
            <textarea
              className={styles.textarea}
              value={desc}
              onChange={e => setDesc(e.target.value)}
              placeholder="Add more details…"
              rows={3}
              maxLength={500}
            />
          </div>

          {/* Due Date */}
          <div className={styles.field}>
            <label className={styles.label}>Due Date <span className={styles.optional}>(optional)</span></label>
            <input
              className={styles.input}
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Priority */}
          <div className={styles.field}>
            <label className={styles.label}>Priority</label>
            <div className={styles.priorityGroup}>
              {PRIORITIES.map(p => (
                <button
                  key={p.value}
                  className={styles.priorityBtn}
                  data-value={p.value}
                  data-active={priority === p.value}
                  onClick={() => setPriority(p.value)}
                  type="button"
                >
                  <span className={styles.priorityDot} data-value={p.value} />
                  <span className={styles.priorityLabel}>{p.label}</span>
                  <span className={styles.priorityDesc}>{p.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div className={styles.field}>
            <label className={styles.label}>Category</label>
            <div className={styles.catGroup}>
              {CATEGORIES.map(c => (
                <button
                  key={c.value}
                  className={styles.catBtn}
                  data-active={category === c.value}
                  onClick={() => setCategory(c.value)}
                  type="button"
                >
                  <span className={styles.catIcon}>{c.icon}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button className={styles.saveBtn} onClick={handleSave}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            {isEdit ? 'Save Changes' : 'Add Task'}
          </button>
        </div>
      </div>
    </div>
  );
}
