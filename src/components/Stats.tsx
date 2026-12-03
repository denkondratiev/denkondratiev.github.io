import { stats } from '../data/content';
import styles from './Stats.module.less';

export function Stats() {
  return (
    <div className={styles.wrap}>
      <dl className={styles.stats}>
        {stats.map((s) => (
          <div key={s.label} className={styles.item}>
            <dt className={styles.label}>{s.label}</dt>
            <dd className={styles.value}>{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
