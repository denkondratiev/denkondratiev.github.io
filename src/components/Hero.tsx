import { useState, type CSSProperties } from 'react';
import portrait from '../assets/photos/portrait.jpg';
import mustache from '../assets/photos/mustache-hover.jpg';
import { contacts, profile } from '../data/content';
import { ContactList } from './ContactList';
import { Rich } from './Rich';
import styles from './Hero.module.less';

const SLATS = 8;

export function Hero() {
  const [lead, verb, accent, tail] = profile.headline;
  // Easter egg: hover (or tap / Enter) swaps the portrait for the mustache photo.
  const [flipped, setFlipped] = useState(false);

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.text}>
        <p className={styles.eyebrow}>
          <span className={styles.status} aria-hidden="true" />
          {profile.role} · {profile.location} ({profile.timezone})
        </p>

        <h1 id="hero-title" className={styles.title}>
          <span className="visually-hidden">{profile.name} — </span>
          {lead} {verb} <em>{accent}</em> {tail}
        </h1>

        <p className={styles.intro}>
          <Rich text={profile.intro} />
        </p>

        <ContactList contacts={contacts} />

        <ul className={styles.tags} aria-label="Availability">
          {profile.availability.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <figure className={styles.photo}>
        <button
          type="button"
          className={styles.frame}
          style={{ '--front': `url(${portrait})`, '--back': `url(${mustache})`, '--n': SLATS } as CSSProperties}
          data-flipped={flipped || undefined}
          aria-pressed={flipped}
          aria-label={`Portrait of ${profile.name}. Press to see the after-hours version`}
          onClick={() => setFlipped((v) => !v)}
        >
          {/* Trivision-billboard effect: each slat is a 3D prism with the portrait
              slice on its front face and the mustache slice on its side face. */}
          {Array.from({ length: SLATS }, (_, i) => (
            <span key={i} className={styles.slat} style={{ '--i': i } as CSSProperties} aria-hidden="true">
              <span className={styles.faceFront} />
              <span className={styles.faceSide} />
            </span>
          ))}
          <span className={styles.hint} aria-hidden="true" />
        </button>
        <figcaption>
          {profile.name}
          <span>{profile.focus.join(' · ')}</span>
        </figcaption>
      </figure>
    </section>
  );
}
