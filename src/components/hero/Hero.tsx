import { site } from '../../content/site';
import { about } from '../../content/about';
import { FadeImage } from '../ui/FadeImage';
import { Flourish } from '../ui/Deco';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="overview" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.over}>{site.role} · from Oporto</p>
          <h1 id="hero-title" className={styles.name}>
            <span>Bruno</span>
            <span>Silva</span>
          </h1>
          <p className={styles.title}>
            who likes building real systems, and figuring out how all the pieces fit together.
          </p>

          <Flourish className={styles.flourish} />

          <p className={styles.support}>{site.supportingLine}</p>

          <p className={styles.availability}>
            <span className={styles.statusDot} aria-hidden="true" />
            {site.availability}
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#systems">
              See what I&apos;ve built
            </a>
            <a className={styles.secondary} href={`mailto:${site.email}`}>
              Get in touch
            </a>
          </div>
        </div>

        {about.portrait && (
          <figure className={styles.portrait}>
            <div className={styles.arch}>
              <FadeImage
                className={styles.portraitImg}
                src={about.portrait}
                alt={about.portraitAlt ?? site.name}
                width={880}
                height={1100}
              />
            </div>
            <figcaption className={styles.plaque}>Oporto · MMXXVI</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
