import { stack } from '../../content/site';
import styles from './ProofRail.module.css';

export function ProofRail() {
  return (
    <section className={styles.rail} aria-label="Tools I work with">
      <div className={`container ${styles.inner}`}>
        <span className={styles.label}>Currently working with</span>
        <ul className={styles.list}>
          {stack.map((tech) => (
            <li key={tech} className={styles.item}>
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
