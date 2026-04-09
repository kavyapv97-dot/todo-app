'use client';
// components/TaskCard.tsx
import { useState } from 'react';
import { Task } from '@/lib/types';
import styles from './TaskCard.module.css';

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const PRIORITY_LABELS = { high: 'High', medium: 'Med', low: 'Low' };
const CATEGORY_LABELS = {
  personal: 'Personal', work: 'Work', shopping: 'Shopping',
  health: 'Health', other: 'Other',
};

function formatDate(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const due = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.round((due.getTime() - today.getTime()) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff < 0) return `${Math.abs(diff)}d overdue`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function TaskCard({ task, onToggle, onDelete, onEdit }: Props) {
  const [confirming, setConfirming] = useState(false);
  const isOverdue = task.dueDate && !task.completed &&
    new Date(task.dueDate) < new Date(new Date().toDateString());

  const handleDelete = () => {
    if (confirming) { onDelete(task.id); }
    else {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 2500);
    }
  };

  return (
    <div className={styles.card} data-completed={task.completed} data-priority={task.priority}>
      <div className={styles.priorityBar} data-priority={task.priority} />

      <button
        className={styles.checkbox}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
        data-completed={task.completed}
      >
        {task.completed && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        )}
      </button>

      <div className={styles.body} onClick={() => onEdit(task)}>
        <div className={styles.title} data-completed={task.completed}>{task.title}</div>
        {task.description && (
          <div className={styles.desc}>{task.description}</div>
        )}
        <div className={styles.meta}>
          <span className={styles.badge} data-type="category">
            {CATEGORY_LABELS[task.category]}
          </span>
          <span className={styles.badge} data-priority={task.priority}>
            {PRIORITY_LABELS[task.priority]}
          </span>
          {task.dueDate && (
            <span className={styles.due} data-overdue={isOverdue}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.editBtn} onClick={() => onEdit(task)} aria-label="Edit">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        </button>
        <button
          className={styles.deleteBtn}
          onClick={handleDelete}
          data-confirming={confirming}
          aria-label={confirming ? 'Confirm delete' : 'Delete'}
        >
          {confirming ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
