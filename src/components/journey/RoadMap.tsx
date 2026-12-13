import type { CSSProperties } from 'react';
import type { JourneyMilestone } from '../../content/types';
import styles from './RoadMap.module.css';

const W = 1100;
const H = 280;
const PEAK = 95;
const VALLEY = 180;

interface Stop {
  id: string;
  x: number;
  y: number;
  above: boolean;
  place: string;
  year: string;
  here: boolean;
}

function layout(milestones: JourneyMilestone[]): Stop[] {
  const n = milestones.length;
  const step = n > 1 ? (W - 140) / (n - 1) : 0;
  return milestones.map((m, i) => {
    const above = i % 2 === 1;
    return {
      id: m.id,
      x: 70 + i * step,
      y: above ? PEAK : VALLEY,
      above,
      place: m.map.place,
      year: m.map.year,
      here: i === n - 1,
    };
  });
}

function roadPath(stops: Stop[]): string {
  return stops.reduce((d, s, i) => {
    if (i === 0) return `M${s.x} ${s.y}`;
    const p = stops[i - 1];
    const mid = (s.x - p.x) / 2;
    return `${d} C${p.x + mid} ${p.y},${s.x - mid} ${s.y},${s.x} ${s.y}`;
  }, '');
}

interface RoadMapProps {
  /** Milestones in chronological order, oldest first. */
  milestones: JourneyMilestone[];
  revealed: boolean;
}

export function RoadMap({ milestones, revealed }: RoadMapProps) {
  const stops = layout(milestones);

  return (
    <div
      className={`${styles.map} ${revealed ? styles.revealed : ''}`}
      style={{ aspectRatio: `${W} / ${H}` }}
      aria-hidden="true"
    >
      <svg className={styles.svg} viewBox={`0 0 ${W} ${H}`} fill="none">
        <g className={styles.compass} transform="translate(1040 232)">
          <circle r="17" />
          <path d="M0 -30 V30 M-30 0 H30" />
          <path className={styles.needle} d="M0 -26 L5 -4 L0 0 L-5 -4 Z" />
          <text y="-34" textAnchor="middle">
            N
          </text>
        </g>
        <path className={styles.road} d={roadPath(stops)} />
        {stops.map((s, i) => (
          <g
            key={s.id}
            className={styles.stopMark}
            style={{ '--i': i } as CSSProperties}
          >
            {s.here && <circle className={styles.halo} cx={s.x} cy={s.y} r="19" />}
            <circle className={s.here ? styles.dotHere : styles.dot} cx={s.x} cy={s.y} r={s.here ? 11 : 8} />
          </g>
        ))}
      </svg>

      {stops.map((s, i) => (
        <div
          key={s.id}
          className={`${styles.label} ${s.above ? styles.above : styles.below}`}
          style={
            {
              left: `${(s.x / W) * 100}%`,
              top: `${(s.y / H) * 100}%`,
              '--i': i,
            } as CSSProperties
          }
        >
          <span className={styles.place}>{s.place}</span>
          <span className={styles.year}>{s.here ? 'you are here' : s.year}</span>
        </div>
      ))}
    </div>
  );
}
