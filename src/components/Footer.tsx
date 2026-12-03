import { contacts, profile } from '../data/content';
import { Icon } from './Icon';
import styles from './Footer.module.less';

export function Footer() {
  const email = contacts.find((c) => c.kind === 'email');

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <h2 className={styles.title}>
          Let’s build something
          <br />
          that <em>moves metrics</em>.
        </h2>

        <div className={styles.reach}>
          {email && (
            <a className={styles.email} href={email.href}>
              {email.value}
              <Icon name="arrow" width={24} height={24} />
            </a>
          )}
          <ul className={styles.links}>
            {contacts
              .filter((c) => c.kind !== 'email')
              .map((c) => (
                <li key={c.kind}>
                  <a
                    href={c.href}
                    {...(c.kind === 'cv' ? { download: true } : { target: '_blank', rel: 'noreferrer' })}
                  >
                    {c.kind === 'cv' ? 'Download CV' : c.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <div className={styles.bottom}>
          <p>Built with React, TypeScript & LESS</p>
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
