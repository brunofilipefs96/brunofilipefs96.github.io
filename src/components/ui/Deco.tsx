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

/** The personal crest: a heater shield bearing the BS monogram, same as the favicon. */
export function Crest({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`${styles.crest} ${className}`}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="crest-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a3331f" />
          <stop offset="1" stopColor="#6e1f14" />
        </linearGradient>
      </defs>
      <path
        d="M4.5 2 H27.5 V14.5 C27.5 23.5 21.8 28 16 30.5 C10.2 28 4.5 23.5 4.5 14.5 Z"
        fill="url(#crest-field)"
        stroke="#4a160e"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M7 4.5 H25 V14.5 C25 21.8 20.4 25.6 16 27.6 C11.6 25.6 7 21.8 7 14.5 Z"
        fill="none"
        stroke="#d9b56a"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <text
        x="16"
        y="19.4"
        textAnchor="middle"
        fontFamily="Cinzel, Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="11"
        letterSpacing="-0.3"
        fill="#f2e4bf"
      >
        BS
      </text>
    </svg>
  );
}

/** A small gilded medal on a red ribbon, for distinctions. */
export function Medal({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 28" aria-hidden="true" focusable="false">
      <path d="M4 0 H9 L11.5 10 H6.5 Z" fill="#8e2a1c" />
      <path d="M16 0 H11 L8.5 10 H13.5 Z" fill="#6e1f14" />
      <circle cx="10" cy="18.5" r="8.2" fill="#c99a3c" stroke="#7a5520" strokeWidth="1.2" />
      <circle cx="10" cy="18.5" r="5.6" fill="none" stroke="#f2dc9b" strokeWidth="0.8" />
      <path
        d="M10 14.6 L11.1 17.4 L14 17.5 L11.7 19.3 L12.5 22.1 L10 20.5 L7.5 22.1 L8.3 19.3 L6 17.5 L8.9 17.4 Z"
        fill="#7a5520"
      />
    </svg>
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
