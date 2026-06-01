import { about } from '../../content/about';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './About.module.css';

export function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          eyebrow="About"
          title="A bit about me"
          headingId="about-title"
        />

        <div className={styles.split}>
          {about.portrait && (
            <div className={styles.portrait}>
              <img src={about.portrait} alt={about.portraitAlt ?? 'Portrait'} loading="lazy" />
            </div>
          )}

          <div className={styles.body}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}

            {about.currentlyLearning.length > 0 && (
              <div className={styles.learning}>
                <span className={styles.learningLabel}>Currently learning</span>
                <ul className={styles.learningList}>
                  {about.currentlyLearning.map((item) => (
                    <li key={item} className={styles.learningItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
