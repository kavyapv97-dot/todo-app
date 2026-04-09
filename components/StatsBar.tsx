'use client';
// components/StatsBar.tsx
import styles from './StatsBar.module.css';

interface Props {
  stats: { total: number; active: number; completed: number };
  onClearCompleted: () => void;
}

export default function StatsBar({ stats, onClearCompleted }: Props) {
  const pct = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div>
          <div className={styles.label}>Today&apos;s Progress</div>
          <div className={styles.count}>
            <span className={styles.big}>{stats.completed}</span>
            <span className={styles.sep}>/</span>
            <span className={styles.total}>{stats.total}</span>
            <span className={styles.done}>tasks done</span>
          </div>
        </div>
        <div className={styles.pct}>{pct}%</div>
      </div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className={styles.bottom}>
        <div className={styles.chips}>
          <span className={styles.chip} data-type="active">
            <span className={styles.dot} data-type="active" />
            {stats.active} active
          </span>
          <span className={styles.chip} data-type="done">
            <span className={styles.dot} data-type="done" />
            {stats.completed} done
          </span>
        </div>
        {stats.completed > 0 && (
          <button className={styles.clear} onClick={onClearCompleted}>
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}
