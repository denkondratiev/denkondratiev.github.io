import { experience } from '../data/content';
import { Rich } from './Rich';
import { Section } from './Section';
import styles from './Experience.module.less';

export function Experience() {
  return (
    <Section id="experience" index="03" label="Experience">
      <ol className={styles.list}>
        {experience.map((job) => (
          <li key={job.role} className={`${styles.job} reveal`}>
            <div className={styles.when}>
              <span>{job.period}</span>
              <span className={styles.place}>{job.place}</span>
            </div>
            <div>
              <h3 className={styles.role}>{job.role}</h3>
              <p className={styles.company}>{job.company}</p>
              <ul className={styles.points}>
                {job.points.map((pt) => (
                  <li key={pt}>
                    <Rich text={pt} />
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
