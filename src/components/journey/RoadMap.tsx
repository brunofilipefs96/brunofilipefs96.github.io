import type { CSSProperties } from 'react';
import type { RoadIcon, RoadMapData, RoadStop } from '../../content/types';
import { Medal } from '../ui/Deco';
import styles from './RoadMap.module.css';

type Orientation = 'horizontal' | 'vertical';
type Side = 'above' | 'below' | 'right';

interface Spot {
  x: number;
  y: number;
  side: Side;
}

interface Layout {
  w: number;
  h: number;
  /** Positions for the main stops, in order. */
  stops: Spot[];
  branch: Spot;
  /** Where along the segment after the branch's stop the side path leaves (0 to 1). */
  forkAt: number;
  compass: { x: number; y: number; scale: number };
}

/* Hand-placed so labels, icons and roads never collide. Wide screens read
   left to right; small screens read top to bottom with labels on the right. */
const LAYOUTS: Record<Orientation, Layout> = {
  horizontal: {
    w: 1100,
    h: 500,
    stops: [
      { x: 120, y: 290, side: 'below' },
      { x: 390, y: 150, side: 'above' },
      { x: 655, y: 290, side: 'below' },
      { x: 960, y: 150, side: 'above' },
    ],
    branch: { x: 900, y: 370, side: 'right' },
    forkAt: 0.36,
    compass: { x: 66, y: 86, scale: 1 },
  },
  vertical: {
    w: 360,
    h: 870,
    stops: [
      { x: 50, y: 80, side: 'right' },
      { x: 126, y: 250, side: 'right' },
      { x: 50, y: 430, side: 'right' },
      { x: 50, y: 750, side: 'right' },
    ],
    branch: { x: 146, y: 625, side: 'right' },
    forkAt: 0.4,
    compass: { x: 326, y: 172, scale: 0.75 },
  },
};

type Point = { x: number; y: number };
type Segment = [Point, Point, Point, Point];

/** Control points between two stops: horizontal tangents on wide screens,
   vertical ones on small screens, with a gentle sway when stops line up. */
function segment(a: Point, b: Point, orientation: Orientation): Segment {
  if (orientation === 'vertical') {
    const mid = (b.y - a.y) / 2;
    const sway = a.x === b.x ? 46 : 0;
    return [a, { x: a.x + sway, y: a.y + mid }, { x: b.x - sway, y: b.y - mid }, b];
  }
  const mid = (b.x - a.x) / 2;
  return [a, { x: a.x + mid, y: a.y }, { x: b.x - mid, y: b.y }, b];
}

function pointOn([p0, p1, p2, p3]: Segment, t: number): Point {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return {
    x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
    y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
  };
}

const curve = ([, c1, c2, end]: Segment) => `C${c1.x} ${c1.y},${c2.x} ${c2.y},${end.x} ${end.y}`;

/** Small sepia glyphs drawn inside each stop's medallion. */
const GLYPHS: Record<Exclude<RoadIcon, 'treasure'>, string> = {
  school: 'M-8 -1 L0 -8 L8 -1 M-6 -2.5 V7 H6 V-2.5 M-1.7 7 V3 H1.7 V7 M0 -8 V-10.5',
  forge:
    'M-8 2 H5.5 C5.5 4,3.5 5,1.5 5 V6.5 H4.5 V8.5 H-4.5 V6.5 H-1.5 V5 C-5 5,-8 4,-8 2 Z M-2 -1 L4 -7 M2 -9 L6.5 -4.5',
  tower:
    'M-5 8 V-2.5 H5 V8 Z M-5 -2.5 V-8 H-3 V-6 H-1 V-8 H1 V-6 H3 V-8 H5 V-2.5 M-1.6 8 V4 Q0 2 1.6 4 V8',
  banner: 'M-5 9 V-9 M-5 -8 H6.5 L3.5 -4.5 L6.5 -1 H-5',
};

function StopMarker({ stop, at }: { stop: RoadStop; at: Point }) {
  if (stop.icon === 'treasure') {
    const d = 'M-15 -13 C-6 -5,4 5,15 15 M14 -15 C5 -5,-5 5,-15 14';
    return (
      <g transform={`translate(${at.x} ${at.y}) rotate(-4)`}>
        <circle className={styles.dig} r="24" />
        <path className={styles.xShadow} d={d} />
        <path className={styles.x} d={d} />
      </g>
    );
  }
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <circle className={styles.medallion} r="17" />
      <circle className={styles.medallionRing} r="13.5" />
      <path className={styles.glyph} d={GLYPHS[stop.icon]} />
    </g>
  );
}

/** Faint landmarks that fill the empty parts of the wide map. */
function Scenery() {
  return (
    <g className={styles.scenery}>
      <path d="M170 110 L196 72 L214 96 L232 64 L262 110" />
      <path d="M190 84 L196 72 L202 82 M226 74 L232 64 L238 74" />
      {[
        [548, 118],
        [572, 108],
        [596, 120],
      ].map(([x, y]) => (
        <path key={`${x}`} d={`M${x} ${y + 18} V${y + 10} M${x - 9} ${y + 10} L${x} ${y - 6} L${x + 9} ${y + 10} Z`} />
      ))}
      <path d="M330 404 Q345 394 360 404 T390 404 M352 418 Q367 408 382 418 T412 418" />
      {[
        [760, 92],
        [784, 84],
      ].map(([x, y]) => (
        <path key={`${x}`} d={`M${x} ${y + 16} V${y + 9} M${x - 8} ${y + 9} L${x} ${y - 5} L${x + 8} ${y + 9} Z`} />
      ))}
    </g>
  );
}

const tree = (x: number, y: number, s = 1) =>
  `M${x} ${y + 18 * s} V${y + 10 * s} M${x - 9 * s} ${y + 10 * s} L${x} ${y - 6 * s} L${x + 9 * s} ${y + 10 * s} Z`;

/** The same faint landmarks, placed in the gaps of the tall map. */
function VerticalScenery() {
  return (
    <g className={styles.scenery}>
      {/* Mountains between Learning by Building and ATEC */}
      <path d="M226 342 L252 302 L270 326 L290 292 L322 342" />
      <path d="M246 312 L252 302 L258 312 M284 302 L290 292 L296 302" />
      {/* A copse beside the road below Learning by Building */}
      <path d={tree(28, 262, 0.85)} />
      <path d={tree(50, 276, 0.85)} />
      {/* Trees on the far side of the side path */}
      <path d={tree(262, 530, 0.9)} />
      <path d={tree(286, 520, 0.9)} />
      <path d={tree(310, 532, 0.9)} />
      {/* Hills near the top */}
      <path d="M232 150 Q252 128 272 150 Q290 132 308 150" />
      {/* The sea at the bottom */}
      <path d="M214 818 Q229 808 244 818 T274 818 M236 834 Q251 824 266 834 T296 834" />
    </g>
  );
}

interface RoadMapProps {
  data: RoadMapData;
  revealed: boolean;
  orientation?: Orientation;
}

export function RoadMap({ data, revealed, orientation = 'horizontal' }: RoadMapProps) {
  const layout = LAYOUTS[orientation];
  const { w, h } = layout;
  const vertical = orientation === 'vertical';
  const stops = data.stops.map((stop, i) => ({ stop, spot: layout.stops[i] }));

  const segments = stops.slice(1).map((s, i) => segment(stops[i].spot, s.spot, orientation));
  const mainRoad = `M${stops[0].spot.x} ${stops[0].spot.y} ${segments.map(curve).join(' ')}`;

  const forkIndex = data.stops.findIndex((s) => s.id === data.branch.from);
  const fork = pointOn(segments[Math.max(forkIndex, 0)], layout.forkAt);
  const b = layout.branch;
  const sideRoad = vertical
    ? `M${fork.x} ${fork.y} C${fork.x + 34} ${fork.y + 18},${b.x - 56} ${b.y},${b.x} ${b.y}`
    : `M${fork.x} ${fork.y} C${fork.x + 40} ${fork.y + 60},${b.x - 90} ${b.y},${b.x} ${b.y}`;

  const labelled = [...stops, { stop: data.branch as RoadStop, spot: b }];
  const sideClass: Record<Side, string> = {
    above: styles.above,
    below: styles.below,
    right: styles.right,
  };

  return (
    <div className={`${styles.frame} ${vertical ? styles.vertical : styles.horizontal}`}>
      <div
        className={`${styles.map} ${revealed ? styles.revealed : ''}`}
        style={{ aspectRatio: `${w} / ${h}` }}
        aria-hidden="true"
      >
        <svg className={styles.svg} viewBox={`0 0 ${w} ${h}`} fill="none">
          {vertical ? <VerticalScenery /> : <Scenery />}

          <g
            className={styles.compass}
            transform={`translate(${layout.compass.x} ${layout.compass.y}) scale(${layout.compass.scale})`}
          >
            <circle r="22" />
            <circle r="15" className={styles.compassInner} />
            <path d="M0 -36 V36 M-36 0 H36" />
            <path className={styles.needle} d="M0 -32 L5.5 -5 L0 0 L-5.5 -5 Z" />
            <path className={styles.needleSouth} d="M0 32 L5.5 5 L0 0 L-5.5 5 Z" />
            <text y="-42" textAnchor="middle">
              N
            </text>
          </g>

          <path className={styles.road} d={mainRoad} />
          <path className={styles.sideRoad} d={sideRoad} />

          {labelled.map(({ stop, spot }, i) => (
            <g key={stop.id} className={styles.stopMark} style={{ '--i': i } as CSSProperties}>
              <StopMarker stop={stop} at={spot} />
            </g>
          ))}
        </svg>

        {labelled.map(({ stop, spot }, i) => (
          <div
            key={stop.id}
            className={`${styles.label} ${sideClass[spot.side]} ${stop.here ? styles.labelHere : ''}`}
            style={
              {
                left: `${(spot.x / w) * 100}%`,
                top: `${(spot.y / h) * 100}%`,
                '--i': i,
              } as CSSProperties
            }
          >
            <span className={styles.title}>{stop.title}</span>
            <span className={styles.place}>{stop.place}</span>
            <span className={styles.years}>{stop.years}</span>
            {stop.award && (
              <span className={styles.award}>
                <Medal className={styles.medal} />
                {stop.award}
              </span>
            )}
          </div>
        ))}

        {labelled
          .filter(({ stop }) => stop.here)
          .map(({ stop, spot }) => (
            <span
              key={`${stop.id}-here`}
              className={styles.here}
              style={
                {
                  left: `${(spot.x / w) * 100}%`,
                  top: `${(spot.y / h) * 100}%`,
                  '--i': labelled.length,
                } as CSSProperties
              }
            >
              you are here
            </span>
          ))}
      </div>
    </div>
  );
}
