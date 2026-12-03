import { useEffect, useState } from 'react';
import type { Contact } from '../data/content';
import { Icon } from './Icon';
import styles from './ContactList.module.less';

export function ContactList({ contacts }: { contacts: Contact[] }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard unavailable (insecure context / denied) — the mailto link still works.
    }
  };

  return (
    <ul className={styles.list} aria-label="Contacts">
      {contacts.map((c) => (
        <li key={c.kind} className={styles.item}>
          <a
            href={c.href}
            className={styles.link}
            {...(c.kind === 'cv'
              ? { download: true }
              : c.kind === 'email'
                ? {}
                : { target: '_blank', rel: 'noreferrer' })}
          >
            <Icon name={c.kind} className={styles.icon} />
            {c.kind === 'email' ? (
              <span className={styles.text}>
                <span className={styles.label}>{c.label}</span>
                <span className={styles.value}>{c.value}</span>
              </span>
            ) : (
              <span className={styles.value}>{c.kind === 'cv' ? 'CV (PDF)' : c.label}</span>
            )}
          </a>
          {c.kind === 'email' && (
            <button type="button" className={styles.copy} onClick={() => copy(c.value)}>
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
