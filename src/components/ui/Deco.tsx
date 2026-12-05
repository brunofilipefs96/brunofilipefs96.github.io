import styles from './Deco.module.css';

/** A thread-and-node connector rendered in the gap between two sections. */
export function SectionDivider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <span className={`${styles.thread} ${styles.threadTop}`} />
      <span className={styles.node} />
      <span className={`${styles.thread} ${styles.threadBottom}`} />
    </div>
  );
}

/** Viewfinder corner ticks framing a positioned block. */
export function CornerTicks() {
  return (
    <span className={styles.ticks} aria-hidden="true">
      <span className={`${styles.tick} ${styles.tl}`} />
      <span className={`${styles.tick} ${styles.tr}`} />
      <span className={`${styles.tick} ${styles.bl}`} />
      <span className={`${styles.tick} ${styles.br}`} />
    </span>
  );
}
