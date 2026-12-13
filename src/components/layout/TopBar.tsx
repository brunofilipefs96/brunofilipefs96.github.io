import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { site } from '../../content/site';
import { EditionLink } from '../../shared/EditionLink';
import { Crest } from '../ui/Deco';
import styles from './TopBar.module.css';

const navItems = [
  { label: 'The Systems', href: '#systems', chapter: 'Chapter I' },
  { label: 'The Road', href: '#journey', chapter: 'Chapter II' },
  { label: 'The Arsenal', href: '#stack', chapter: 'Chapter III' },
  { label: 'Side Quests', href: '#lab', chapter: 'Chapter IV' },
  { label: 'Send a Raven', href: '#contact', chapter: 'Epilogue' },
];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const navIds = navItems.map((item) => item.href.slice(1));

/** Opens and closes the small-screen menu: Escape, outside clicks and links close it. */
function useMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // The panel is visibility: hidden while closed, so wait a frame before focusing.
    const frame = requestAnimationFrame(() =>
      panelRef.current?.querySelector<HTMLElement>('a')?.focus(),
    );

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onResize = () => {
      if (window.matchMedia('(min-width: 1120px)').matches) setOpen(false);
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

  return { open, setOpen, buttonRef, panelRef };
}

export function TopBar() {
  const active = useActiveSection(navIds);
  const menu = useMenu();

  return (
    <header className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.logo} href="#overview">
          <Crest />
          Bruno <span className={styles.logoDot} aria-hidden="true">·</span> Silva
        </a>
        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {navItems.map((item) => {
              const isActive = item.href.slice(1) === active;
              return (
                <li key={item.href}>
                  <a
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className={styles.right}>
          <EditionLink
            href="/lab/"
            className={styles.alt}
            ariaLabel="Open the alternative, futuristic edition of this site"
          >
            To the future ↗
          </EditionLink>
          <a
            className={styles.cta}
            href={`mailto:${site.email}`}
            aria-label={`Email ${site.name}`}
          >
            Get in touch
          </a>
          <button
            ref={menu.buttonRef}
            type="button"
            className={`${styles.menuButton} ${menu.open ? styles.menuButtonOpen : ''}`}
            aria-expanded={menu.open}
            aria-controls="chapter-menu"
            aria-label={menu.open ? 'Close the chapters menu' : 'Open the chapters menu'}
            onClick={() => menu.setOpen((value) => !value)}
          >
            <span className={styles.menuLines} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        id="chapter-menu"
        ref={menu.panelRef}
        className={`${styles.menu} ${menu.open ? styles.menuOpen : ''}`}
      >
        <nav className={styles.menuScroll} aria-label="Chapters">
          <p className={styles.menuHeading}>The Chapters</p>
          <ol className={styles.menuList}>
            {navItems.map((item, index) => {
              const isActive = item.href.slice(1) === active;
              return (
                <li key={item.href} style={{ '--i': index } as CSSProperties}>
                  <a
                    className={`${styles.menuLink} ${isActive ? styles.menuLinkActive : ''}`}
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => menu.setOpen(false)}
                  >
                    <span className={styles.menuChapter}>{item.chapter}</span>
                    <span className={styles.menuLabel}>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
          <div className={styles.menuFoot}>
            <a className={styles.menuMail} href={`mailto:${site.email}`}>
              Get in touch
            </a>
            <EditionLink
              href="/lab/"
              className={styles.menuFuture}
              ariaLabel="Open the alternative, futuristic edition of this site"
            >
              To the future ↗
            </EditionLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
