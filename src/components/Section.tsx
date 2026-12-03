import type { ReactNode } from 'react';
import styles from './Section.module.less';

interface SectionProps {
  id: string;
  label: string;
  index: string;
  children: ReactNode;
}

/** Editorial section: small mono label on the left, content on the right. */
export function Section({ id, label, index, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.label}>
        <span className={styles.index}>{index}</span>
        {label}
      </h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
