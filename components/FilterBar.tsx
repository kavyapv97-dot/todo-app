'use client';
// components/FilterBar.tsx
import { Filter, Category } from '@/lib/types';
import styles from './FilterBar.module.css';

const CATEGORIES: { value: Category | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'All', icon: '◈' },
  { value: 'personal', label: 'Personal', icon: '◉' },
  { value: 'work', label: 'Work', icon: '◆' },
  { value: 'shopping', label: 'Shopping', icon: '◑' },
  { value: 'health', label: 'Health', icon: '◍' },
  { value: 'other', label: 'Other', icon: '◌' },
];

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

interface Props {
  filter: Filter;
  category: Category | 'all';
  onFilter: (f: Filter) => void;
  onCategory: (c: Category | 'all') => void;
}

export default function FilterBar({ filter, category, onFilter, onCategory }: Props) {
  return (
    <div className={styles.wrap}>
      <div className={styles.tabs}>
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={styles.tab}
            data-active={filter === f.value}
            onClick={() => onFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className={styles.cats}>
        {CATEGORIES.map(c => (
          <button
            key={c.value}
            className={styles.cat}
            data-active={category === c.value}
            onClick={() => onCategory(c.value)}
          >
            <span className={styles.catIcon}>{c.icon}</span>
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
