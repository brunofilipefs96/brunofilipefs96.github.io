import { site } from '../../content/site';
import styles from './TopBar.module.css';

const navItems = [
  { label: 'Intro', href: '#overview' },
  { label: 'Systems', href: '#systems' },
  { label: 'Side projects', href: '#lab' },
  { label: 'Journey', href: '#journey' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export function TopBar() {
  return (
    <header className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <a className={styles.logo} href="#overview">
          {site.name}
          <span className={styles.logoMark}>· Portfolio</span>
        </a>
        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a className={styles.navLink} href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          className={styles.cta}
          href={`mailto:${site.email}`}
          aria-label={`Email ${site.name}`}
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}
