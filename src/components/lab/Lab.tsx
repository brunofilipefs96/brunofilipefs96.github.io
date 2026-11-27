import type { CSSProperties } from 'react';
import { labProjects } from '../../content/projects';
import { useReveal } from '../../hooks/useReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { FadeImage } from '../ui/FadeImage';
import styles from './Lab.module.css';

export function Lab() {
  const { ref, revealed } = useReveal<HTMLUListElement>();

  if (labProjects.length === 0) return null;

  return (
    <section id="lab" className={styles.section} aria-labelledby="lab-title">
      <div className="container">
        <SectionHeader
          eyebrow="Side projects"
          title="Built for fun"
          headingId="lab-title"
          description="Games, prototypes and small experiments I built to try things out and enjoy myself. Less polished than the systems above, on purpose."
        />

        <ul
          ref={ref}
          className={`${styles.grid} ${revealed ? styles.revealed : ''}`}
        >
          {labProjects.map((project, index) => (
            <li
              key={project.slug}
              id={project.slug}
              className={styles.card}
              style={{ '--i': index } as CSSProperties}
            >
              {project.image && (
                <div className={styles.thumb}>
                  <FadeImage src={project.image} alt={project.imageAlt ?? project.title} loading="lazy" />
                </div>
              )}

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.summary}>{project.summary}</p>

                {project.tags && project.tags.length > 0 && (
                  <ul className={styles.tags}>
                    {project.tags.map((tag) => (
                      <li key={tag} className={styles.tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}

                <div className={styles.cardFooter}>
                  <span className={styles.stack}>{project.stack.join(', ')}</span>
                  {project.links.length > 0 ? (
                    <span className={styles.links}>
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          className={styles.link}
                          href={link.href}
                          {...(link.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                        >
                          {link.label}
                        </a>
                      ))}
                    </span>
                  ) : (
                    <span className={styles.private}>Source not public</span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
