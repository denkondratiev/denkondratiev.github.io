import { contacts, navLinks, profile } from '../data/content';
import { Icon } from './Icon';
import styles from './Header.module.less';

export function Header() {
  const email = contacts.find((c) => c.kind === 'email');
  const iconLinks = contacts.filter((c) => c.kind !== 'email');

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand} aria-label={`${profile.name} — back to top`}>
          {profile.name}
          <span className={styles.dot}>.</span>
        </a>

        <nav className={styles.nav} aria-label="Sections">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.contacts}>
          {iconLinks.map((c) => (
            <a
              key={c.kind}
              href={c.href}
              className={styles.icon}
              aria-label={c.kind === 'cv' ? 'Download CV (PDF)' : c.label}
              title={c.kind === 'cv' ? 'Download CV' : c.label}
              {...(c.kind === 'cv' ? { download: true } : { target: '_blank', rel: 'noreferrer' })}
            >
              <Icon name={c.kind} />
            </a>
          ))}
          {email && (
            <a href={email.href} className={styles.cta}>
              Get in touch
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
