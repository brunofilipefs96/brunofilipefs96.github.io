import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { site } from '../content/site';
import { about } from '../content/about';
import { journey } from '../content/journey';
import { stackGroups } from '../content/stack';
import { flagshipProject, labProjects } from '../content/projects';

/* ------------------------------------------------------------------ *
 *  Transmission — an alternate-reality cut of the portfolio.
 *  Electric chrome dreamscape: acidwave + Y2K + halftone + vector
 *  surrealism. Same content as the standard edition, different world.
 * ------------------------------------------------------------------ */

/** Reveal-on-scroll via IntersectionObserver (fires once). */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

function Reveal({
  children,
  className = '',
  delay = 0,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'section' | 'span';
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const Tag = as as 'div';
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/* ---------- Vector-surreal objects (inline SVG, chrome gradients) ---------- */

function GradientDefs() {
  return (
    <svg className="defs" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="g-orb" cx="36%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#b8f3ff" />
          <stop offset="62%" stopColor="#38b6ff" />
          <stop offset="100%" stopColor="#1f63e0" />
        </radialGradient>
        <radialGradient id="g-plasma" cx="36%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="42%" stopColor="#cfc6ff" />
          <stop offset="100%" stopColor="#2f8bff" />
        </radialGradient>
        <linearGradient id="g-iris" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#15c6e6" />
          <stop offset="50%" stopColor="#2f8bff" />
          <stop offset="100%" stopColor="#b7a6ff" />
        </linearGradient>
        <linearGradient id="g-ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b7a6ff" />
          <stop offset="50%" stopColor="#2f8bff" />
          <stop offset="100%" stopColor="#15c6e6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Orb({ className = '', variant = 'cyan' }: { className?: string; variant?: 'cyan' | 'plasma' }) {
  return (
    <svg className={`obj ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="92" fill={variant === 'plasma' ? 'url(#g-plasma)' : 'url(#g-orb)'} />
      <ellipse cx="72" cy="64" rx="34" ry="20" fill="#ffffff" opacity="0.45" />
    </svg>
  );
}

function Torus({ className = '' }: { className?: string }) {
  return (
    <svg className={`obj ${className}`} viewBox="0 0 220 220" aria-hidden="true" focusable="false">
      <circle cx="110" cy="110" r="80" fill="none" stroke="url(#g-ring)" strokeWidth="15" />
      <circle cx="110" cy="110" r="80" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.55" />
    </svg>
  );
}

/* Tribal swirl — sharp asymmetric blades curling one way, the Y2K signature */
const BLADE_L = 'M120 120 C112 70 140 40 172 12 C156 52 146 90 120 120 Z';
const BLADE_S = 'M120 120 C116 92 128 74 148 60 C138 84 130 102 120 120 Z';
const TRIBAL_BLADES: ReadonlyArray<{ d: string; a: number }> = [
  { d: BLADE_L, a: -16 },
  { d: BLADE_S, a: 56 },
  { d: BLADE_L, a: 128 },
  { d: BLADE_S, a: 206 },
  { d: BLADE_L, a: 292 },
];

function Blob({ className = '' }: { className?: string }) {
  return (
    <svg className={`obj ${className}`} viewBox="0 0 240 240" aria-hidden="true" focusable="false">
      <g fill="url(#g-iris)" stroke="rgba(31, 99, 224, 0.22)" strokeWidth="1.5" strokeLinejoin="round">
        {TRIBAL_BLADES.map((b, i) => (
          <path key={i} d={b.d} transform={`rotate(${b.a} 120 120)`} />
        ))}
      </g>
    </svg>
  );
}

function Spark({ className = '' }: { className?: string }) {
  return (
    <svg className={`spark ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 0c1 6.5 5.5 11 12 12-6.5 1-11 5.5-12 12-1-6.5-5.5-11-12-12C6.5 11 11 6.5 12 0z" fill="currentColor" />
    </svg>
  );
}

function RegMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`reg ${className}`} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="20" y1="2" x2="20" y2="38" stroke="currentColor" strokeWidth="1.5" />
      <line x1="2" y1="20" x2="38" y2="20" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* ---------- Social icon ---------- */
function SocialIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className="social-ico">
      <path d={path} />
    </svg>
  );
}

/* ---------- Chips ---------- */
function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((it) => (
        <li key={it} className="chip">
          {it}
        </li>
      ))}
    </ul>
  );
}

/* ================================================================== */

export function App() {
  // Single rAF-throttled scroll listener drives parallax + progress
  // via CSS custom properties (composite-only transforms downstream).
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      root.style.setProperty('--progress', p.toFixed(4));
      if (!reduce) root.style.setProperty('--sy', String(window.scrollY));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const github = site.socials.find((s) => s.label === 'GitHub');
  const linkedin = site.socials.find((s) => s.label === 'LinkedIn');

  return (
    <div className="lab">
      <GradientDefs />
      <div className="progress" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      {/* status bar */}
      <header className="statusbar">
        <span className="sb-live">
          <i className="dot" /> SIGNAL · LIVE
        </span>
        <span className="sb-mid">TRANSMISSION {'//'} ALT EDITION</span>
        <a className="sb-exit" href="/">
          standard edition
        </a>
      </header>

      <main>
        <HeroScene />
        <SignalScene />
        {flagshipProject && <FlagshipScene />}
        <TimelineScene />
        <StackScene />
        <ArcadeScene />
        <AboutScene />
        <SignOffScene github={github} linkedin={linkedin} />
      </main>
    </div>
  );
}

/* ---------- Scene 1 · Boot / Hero ---------- */
function HeroScene() {
  return (
    <section className="scene hero" id="top">
      <div className="sky" aria-hidden="true" />
      <Orb className="hero-orb" />
      <Torus className="hero-torus" />
      <Blob className="hero-blob" />
      <Spark className="hero-spark-a" />

      <div className="hero-inner">
        <p className="hero-kicker">
          <RegMark /> {site.role} · {site.location}
        </p>
        <h1 className="hero-title chrome">
          <span>BRUNO</span>
          <span>SILVA</span>
        </h1>
        <p className="hero-sub">{site.intro}</p>
        <a className="scroll-cue" href="#signal" aria-label="Scroll to enter">
          <span>enter</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </a>
      </div>
    </section>
  );
}

/* ---------- Scene 2 · Signal / Statement ---------- */
function SignalScene() {
  const words = site.headline.split(' ');
  return (
    <section className="scene signal" id="signal">
      <Torus className="sig-torus" />
      <h2 className="sig-line">
        {words.map((w, i) => (
          <Reveal as="span" key={`${w}-${i}`} className="word" delay={i * 55}>
            {w}&nbsp;
          </Reveal>
        ))}
      </h2>
      <Reveal className="sig-support" delay={200}>
        <p>{site.supportingLine}</p>
      </Reveal>
    </section>
  );
}

/* ---------- Scene 3 · Flagship system ---------- */
function FlagshipScene() {
  const p = flagshipProject!;
  return (
    <section className="scene flagship" id="systems">
      <Reveal className="sec-head">
        <span className="sec-no">01</span>
        <h2 className="sec-title chrome-soft">Flagship system</h2>
      </Reveal>

      <Reveal className="panel" delay={80}>
        <div className="panel-media">
          {p.image && <img src={p.image} alt={p.imageAlt ?? p.title} loading="lazy" />}
          <span className="halftone" aria-hidden="true" />
          <span className="panel-status">{p.status}</span>
        </div>
        <div className="panel-body">
          <p className="panel-domain">{p.domain}</p>
          <h3 className="panel-title">{p.title}</h3>
          <p className="panel-summary">{p.summary}</p>
          {p.detail?.whatIBuilt && (
            <ul className="built">
              {p.detail.whatIBuilt.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          <Chips items={p.stack} />
          {p.links[0] && (
            <a className="btn btn-glow" href={p.links[0].href} target="_blank" rel="noopener noreferrer">
              {p.links[0].label}
            </a>
          )}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Scene 4 · Timeline / Journey ---------- */
function TimelineScene() {
  return (
    <section className="scene timeline" id="journey">
      <Reveal className="sec-head">
        <span className="sec-no">02</span>
        <h2 className="sec-title chrome-soft">The signal path</h2>
      </Reveal>
      <ol className="tl">
        {journey.map((m, i) => (
          <Reveal as="li" key={m.id} className={`tl-item ${m.current ? 'is-now' : ''}`} delay={i * 40}>
            <span className="tl-node" aria-hidden="true" />
            <div className="tl-card">
              <div className="tl-top">
                <span className="tl-period">{m.period}</span>
                {m.current && <span className="tl-badge">NOW</span>}
              </div>
              <h3 className="tl-title">{m.title}</h3>
              <p className="tl-summary">{m.summary}</p>
              {m.technologies && <Chips items={m.technologies} />}
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Scene 5 · Stack grid ---------- */
function StackScene() {
  return (
    <section className="scene stack" id="stack">
      <Reveal className="sec-head">
        <span className="sec-no">03</span>
        <h2 className="sec-title chrome-soft">What I run on</h2>
      </Reveal>
      <div className="grid">
        {stackGroups.map((g, i) => (
          <Reveal key={g.id} className="tile" delay={i * 50}>
            <div className="tile-glow" aria-hidden="true" />
            <h3 className="tile-name">{g.name}</h3>
            <Chips items={g.items} />
            <p className="tile-usage">{g.usage}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Scene 6 · Arcade / Games ---------- */
function ArcadeScene() {
  return (
    <section className="scene arcade" id="lab">
      <Reveal className="sec-head">
        <span className="sec-no">04</span>
        <h2 className="sec-title chrome-soft">Built for fun</h2>
      </Reveal>
      <div className="cart-row">
        {labProjects.map((p, i) => (
          <Reveal key={p.slug} className="cart" delay={i * 60}>
            <div className="cart-screen">
              {p.image && <img src={p.image} alt={p.imageAlt ?? p.title} loading="lazy" />}
              <span className="scanline" aria-hidden="true" />
            </div>
            <div className="cart-body">
              <h3 className="cart-title">{p.title}</h3>
              <p className="cart-domain">{p.domain}</p>
              {p.tags && <Chips items={p.tags} />}
              <div className="cart-links">
                {p.links.length > 0 ? (
                  p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                      {l.label}
                    </a>
                  ))
                ) : (
                  <span className="muted">Source not public</span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Scene 7 · About ---------- */
function AboutScene() {
  return (
    <section className="scene about" id="about">
      <Orb className="about-orb" variant="plasma" />
      <Reveal className="sec-head">
        <span className="sec-no">05</span>
        <h2 className="sec-title chrome-soft">Who is transmitting</h2>
      </Reveal>
      <div className="about-grid">
        <div className="about-copy">
          {about.paragraphs.map((para, i) => (
            <Reveal key={i} delay={i * 60}>
              <p className={i === 0 ? 'about-lead' : 'about-p'}>{para}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="about-side" delay={120}>
          {about.portrait && (
            <figure className="portrait">
              <img src={about.portrait} alt={about.portraitAlt ?? site.name} loading="lazy" />
              <span className="halftone" aria-hidden="true" />
            </figure>
          )}
          <p className="learn-label">Currently decoding</p>
          <Chips items={about.currentlyLearning} />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Scene 8 · Sign-off / Contact ---------- */
function SignOffScene({
  github,
  linkedin,
}: {
  github?: { href: string; iconPath: string };
  linkedin?: { href: string; iconPath: string };
}) {
  const id = useId();
  return (
    <section className="scene signoff" id="contact" aria-labelledby={id}>
      <Blob className="off-blob" />
      <Reveal className="off-inner">
        <h2 id={id} className="off-title chrome">
          LET&apos;S BUILD
          <br />
          SOMETHING
        </h2>
        <p className="off-sub">{site.availability}</p>
        <div className="off-actions">
          <a className="btn btn-glow" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <div className="off-socials">
            {linkedin && (
              <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
                <SocialIcon path={linkedin.iconPath} />
              </a>
            )}
            {github && (
              <a href={github.href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
                <SocialIcon path={github.iconPath} />
              </a>
            )}
          </div>
        </div>
      </Reveal>

      <footer className="eot">
        <span>{'<<'} END OF TRANSMISSION {'>>'}</span>
        <a href="/">Return to the standard edition</a>
      </footer>
    </section>
  );
}
