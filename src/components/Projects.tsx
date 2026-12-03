import { projects, projectsMore } from '../data/content';
import { Icon } from './Icon';
import { Section } from './Section';
import styles from './Projects.module.less';

const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');

export function Projects() {
  return (
    <Section id="projects" index="02" label="Products">
      <ul className={styles.grid}>
        {projects.map((p) => (
          <li key={p.url} className="reveal">
            <a className={styles.card} href={p.url} target="_blank" rel="noreferrer">
              <span className={styles.top}>
                <span className={styles.type}>{p.type}</span>
                {p.current && <span className={styles.now}>now</span>}
              </span>
              <span className={styles.name}>{p.name}</span>
              <span className={styles.note}>{p.note}</span>
              <span className={styles.host}>
                {host(p.url)}
                <Icon name="arrow" width={14} height={14} className={styles.arrow} />
              </span>
            </a>
          </li>
        ))}
        <li className={`${styles.more} reveal`}>{projectsMore}</li>
      </ul>
    </Section>
  );
}
