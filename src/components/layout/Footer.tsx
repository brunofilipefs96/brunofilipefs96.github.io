import { site } from '../../content/site';
import { SocialLinks } from '../ui/SocialLinks';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.note}>Made by {site.name} © 2026</p>
        <SocialLinks className={styles.socials} size={20} />
      </div>
    </footer>
  );
}
