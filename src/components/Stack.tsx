import { stack } from '../data/content';
import { Section } from './Section';
import styles from './Stack.module.less';

export function Stack() {
  return (
    <Section id="stack" index="04" label="Stack">
      <div className={styles.groups}>
        {stack.map((group) => (
          <div key={group.title} className={`${styles.group} reveal`}>
            <h3 className={styles.title}>{group.title}</h3>
            <ul className={styles.chips}>
              {group.items.map((item) => (
                <li key={item} className={group.primary?.includes(item) ? styles.primary : undefined}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
