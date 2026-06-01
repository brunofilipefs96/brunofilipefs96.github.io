import { site } from '../../content/site';
import { projects } from '../../content/projects';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="overview" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{site.name} · {site.role}</p>
          <h1 id="hero-title" className={styles.title}>
            {site.positioning}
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

        <div className={styles.mapPanel} aria-hidden="true">
          <span className={styles.mapLabel}>system map</span>
          <ul className={styles.mapNodes}>
            {projects.slice(0, 5).map((project) => (
              <li key={project.slug} className={styles.mapNode}>
                <span className={styles.nodeDot} />
                <span className={styles.nodeTitle}>{project.title}</span>
                <span className={styles.nodeMeta}>{project.category}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
