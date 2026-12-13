import styles from './Deco.module.css';

/** A centred fleuron row placed between two chapters. */
export function SectionDivider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <span className={styles.rule} />
      <span className={styles.glyphs}>✦ ❦ ✦</span>
      <span className={styles.rule} />
    </div>
  );
}

/** A thin flourish: two rules meeting in an interlaced knot. */
export function Flourish({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`${styles.flourish} ${className}`}
      viewBox="0 0 340 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="1.4">
        <path d="M0 12 H130 M210 12 H340" />
        <path d="M130 12 C145 0,160 0,170 12 C180 24,195 24,210 12" />
        <path d="M130 12 C145 24,160 24,170 12 C180 0,195 0,210 12" />
      </g>
      <circle cx="170" cy="12" r="3" fill="var(--accent)" />
    </svg>
  );
}
