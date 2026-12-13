import { useEffect, useState } from 'react';
import { site } from '../../content/site';
import { EditionLink } from '../../shared/EditionLink';
import { Crest } from '../ui/Deco';
import styles from './TopBar.module.css';

const navItems = [
  { label: 'The Systems', href: '#systems' },
  { label: 'The Road', href: '#journey' },
  { label: 'The Arsenal', href: '#stack' },
  { label: 'Side Quests', href: '#lab' },
  { label: 'Send a Raven', href: '#contact' },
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

export function TopBar() {
  const active = useActiveSection(navIds);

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
        </div>
      </div>
    </header>
  );
}
