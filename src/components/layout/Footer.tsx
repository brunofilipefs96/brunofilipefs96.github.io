import { site } from '../../content/site';
import { SocialLinks } from '../ui/SocialLinks';
import { EditionLink } from '../../shared/EditionLink';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.note}>Made by {site.name} © 2026</p>
        <EditionLink
          href="/lab/"
          className={styles.alt}
          ariaLabel="Open the alternative edition of this site"
        >
          alt edition ↗
        </EditionLink>
        <SocialLinks className={styles.socials} size={20} />
      </div>
    </footer>
  );
}
