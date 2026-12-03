import { wins } from '../data/content';
import { Rich } from './Rich';
import { Section } from './Section';
import styles from './Wins.module.less';

export function Wins() {
  return (
    <Section id="wins" index="01" label="Selected wins">
      <ol className={styles.list}>
        {wins.map((w, i) => (
          <li key={w.title} className={`${styles.item} reveal`}>
            <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className={styles.title}>{w.title}</h3>
              <p className={styles.text}>
                <Rich text={w.text} />
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
