import { journey } from '../../content/journey';
import type { MilestoneKind } from '../../content/types';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './Journey.module.css';

const kindLabel: Record<MilestoneKind, string> = {
  education: 'Learning',
  work: 'Work',
  project: 'Project',
};

export function Journey() {
  return (
    <section id="journey" className={styles.section} aria-labelledby="journey-title">
      <div className="container">
        <SectionHeader
          eyebrow="How I got here"
          title="My journey into software"
          headingId="journey-title"
          description="How I got from curious about computers to building software for a living."
        />

        <ol className={styles.timeline}>
          {journey.map((milestone) => (
            <li key={milestone.id} className={styles.item}>
              <span
                className={`${styles.marker} ${milestone.current ? styles.markerCurrent : ''}`}
                aria-hidden="true"
              />
              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.period}>{milestone.period}</span>
                  <span className={styles.kind} data-kind={milestone.kind}>
                    {kindLabel[milestone.kind]}
                  </span>
                  {milestone.current && <span className={styles.now}>Now</span>}
                </div>

                <h3 className={styles.title}>{milestone.title}</h3>
                <p className={styles.summary}>{milestone.summary}</p>

                {milestone.technologies && milestone.technologies.length > 0 && (
                  <ul className={styles.tech}>
                    {milestone.technologies.map((tech) => (
                      <li key={tech} className={styles.techItem}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
