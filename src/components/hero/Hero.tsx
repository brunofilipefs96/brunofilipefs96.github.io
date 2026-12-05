import { site } from '../../content/site';
import { about } from '../../content/about';
import { FadeImage } from '../ui/FadeImage';
import { CornerTicks } from '../ui/Deco';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="overview" className={styles.hero} aria-labelledby="hero-title">
      <CornerTicks />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.intro}>{site.intro}</p>
          <h1 id="hero-title" className={styles.title}>
            {site.headline}
          </h1>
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
            <div className={styles.portraitFrame}>
              <FadeImage
                className={styles.portraitImg}
                src={about.portrait}
                alt={about.portraitAlt ?? site.name}
                width={880}
                height={1100}
              />
              <span className={styles.portraitScreen} aria-hidden="true" />
            </div>
            <figcaption className={styles.caption}>
              <span className={styles.captionName}>{site.name}</span>
              <span className={styles.captionMeta}>{site.location}</span>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
