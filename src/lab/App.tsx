import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { site } from '../content/site';
import { about } from '../content/about';
import { journey } from '../content/journey';
import { stackGroups } from '../content/stack';
import { flagshipProject, labProjects } from '../content/projects';
import { EditionLink } from '../shared/EditionLink';

/* Transmission: the futuristic cut of the portfolio. Same content as the
   standard "chronicle" edition, received from the other end of time. */

const SECTIONS = [
  { href: '#systems', index: '01', label: 'Systems' },
  { href: '#journey', index: '02', label: 'Timeline' },
  { href: '#stack', index: '03', label: 'Stack' },
  { href: '#lab', index: '04', label: 'Fun' },
  { href: '#contact', index: '05', label: 'Contact' },
];

/** Sticky status bar. On small screens the sections open as a HUD panel. */
function StatusBar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>('a')?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    const onResize = () => {
      if (window.matchMedia('(min-width: 980px)').matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="statusbar">
      <span className="sb-live">
        <i className="dot" /> Signal live · Transmission
      </span>
      <nav className="sb-nav" aria-label="Sections">
        {SECTIONS.map((section) => (
          <a key={section.href} href={section.href}>
            <b>/{section.index}</b> {section.label}
          </a>
        ))}
      </nav>
      <div className="sb-right">
        <EditionLink
          className="sb-exit"
          href="/"
          ariaLabel="Return to the standard, medieval edition of this site"
        >
          ↶ Return to the chronicle
        </EditionLink>
        <button
          ref={buttonRef}
          type="button"
          className={`sb-menu ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="hud-menu"
          aria-label={open ? 'Close the sections menu' : 'Open the sections menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sb-menu-icon" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="sb-menu-text" aria-hidden="true">
            {open ? 'Close' : 'Menu'}
          </span>
        </button>
      </div>

      <div id="hud-menu" ref={panelRef} className={`hud-menu ${open ? 'is-open' : ''}`}>
        <nav className="hud-menu-panel" aria-label="Sections">
          <p className="hud-menu-head">
            <span>◇ Navigation</span>
            <span>{SECTIONS.length} channels</span>
          </p>
          <ol>
            {SECTIONS.map((section, i) => (
              <li key={section.href} style={{ '--i': i } as CSSProperties}>
                <a href={section.href} onClick={() => setOpen(false)}>
                  <b>/{section.index}</b>
                  <span>{section.label}</span>
                  <em aria-hidden="true">→</em>
                </a>
              </li>
            ))}
          </ol>
          <p className="hud-menu-foot">Porto node · signal stable</p>
        </nav>
      </div>
    </header>
  );
}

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

/* ---------- HUD pieces ---------- */

function Brackets() {
  return (
    <span className="brackets" aria-hidden="true">
      <i className="bk tl" />
      <i className="bk tr" />
      <i className="bk bl" />
      <i className="bk br" />
    </span>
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
      <div className="progress" aria-hidden="true" />
      <div className="aura" aria-hidden="true" />
      <div className="gridlines" aria-hidden="true" />

      <StatusBar />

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
      <div className="floor" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">◇ {site.role} · Porto node</p>
          <h1 className="hero-title holo-text">
            <span>BRUNO</span>
            <span>SILVA</span>
          </h1>
          <p className="hero-tag">building real systems.</p>
          <p className="hero-sub">{site.intro} Same story as the chronicle, received from the other end of time.</p>
          <dl className="readouts">
            <div>
              <dt>Live systems</dt>
              <dd>01</dd>
            </div>
            <div>
              <dt>Current node</dt>
              <dd>Logicalis</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>Porto, PT</dd>
            </div>
          </dl>
        </div>

        {about.portrait && (
          <figure className="holo">
            <span className="holo-ring" aria-hidden="true" />
            <Brackets />
            <div className="holo-img">
              <img src={about.portrait} alt={about.portraitAlt ?? site.name} />
            </div>
            <span className="holo-scan" aria-hidden="true" />
            <figcaption className="holo-id">
              ID <b>BRUNO.SILVA</b> · ONLINE
            </figcaption>
          </figure>
        )}
      </div>
      <a className="scroll-cue" href="#signal" aria-label="Scroll to the next section">
        <span>scroll</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </a>
    </section>
  );
}

/* ---------- Scene 2 · Signal / Statement ---------- */
function SignalScene() {
  const words = site.headline.split(' ');
  return (
    <section className="scene signal" id="signal">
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
        <h2 className="sec-title">Flagship system</h2>
      </Reveal>

      <Reveal className="panel" delay={80}>
        <Brackets />
        <div className="panel-media">
          {p.image && <img src={p.image} alt={p.imageAlt ?? p.title} loading="lazy" />}
          <span className="panel-status">● {p.status}</span>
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
        <h2 className="sec-title">The signal path</h2>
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
        <h2 className="sec-title">What I run on</h2>
      </Reveal>
      <div className="grid">
        {stackGroups.map((g, i) => (
          <Reveal key={g.id} className="tile" delay={i * 50}>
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
        <h2 className="sec-title">Built for fun</h2>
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
      <Reveal className="sec-head">
        <span className="sec-no">05</span>
        <h2 className="sec-title">Who is transmitting</h2>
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
      <Reveal className="off-inner">
        <h2 id={id} className="off-title holo-text">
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
        <span>{'<<'} End of transmission {'>>'}</span>
        <EditionLink href="/">↶ Return to the chronicle</EditionLink>
      </footer>
    </section>
  );
}
