'use client';
// components/TaskList.tsx
import { Task } from '@/lib/types';
import TaskCard from './TaskCard';
import styles from './TaskList.module.css';

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

export default function TaskList({ tasks, onToggle, onDelete, onEdit }: Props) {
  if (tasks.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>✦</div>
        <p className={styles.emptyTitle}>All clear</p>
        <p className={styles.emptySubtitle}>No tasks here. Press N or click New Task to add one.</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {tasks.map((task, i) => (
        <li key={task.id} className="fade-in" style={{ animationDelay: `${i * 40}ms` }}>
          <TaskCard task={task} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
        </li>
      ))}
    </ul>
  );
}
