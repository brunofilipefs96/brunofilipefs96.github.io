import { site } from '../../content/site';
import { SocialLinks } from '../ui/SocialLinks';
import { EditionLink } from '../../shared/EditionLink';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.note}>Made by {site.name} · Anno MMXXVI</p>
        <EditionLink
          href="/lab/"
          className={styles.alt}
          ariaLabel="Open the alternative, futuristic edition of this site"
        >
          To the future ↗
        </EditionLink>
        <SocialLinks className={styles.socials} size={20} />
      </div>
    </footer>
  );
}
