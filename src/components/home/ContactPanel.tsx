import { useState } from 'react';
import { site } from '../../content/site';
import { CornerTicks } from '../ui/Deco';
import styles from './ContactPanel.module.css';

export function ContactPanel() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const github = site.socials.find((s) => s.label === 'GitHub');
  const linkedin = site.socials.find((s) => s.label === 'LinkedIn');

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.panel}>
          <CornerTicks />
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className={styles.title}>
            Get in touch
          </h2>
          <p className={styles.intro}>
            Email is the easiest way to reach me. I&apos;m also on LinkedIn and GitHub.
          </p>

          <address className={styles.methods}>
            <div className={styles.method}>
              <span className={styles.label}>Email</span>
              <div className={styles.emailRow}>
                <a className={styles.value} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <button
                  type="button"
                  className={styles.copy}
                  onClick={copyEmail}
                  aria-label={`Copy email address ${site.email} to clipboard`}
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {linkedin && (
              <div className={styles.method}>
                <span className={styles.label}>LinkedIn</span>
                <a
                  className={styles.value}
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                    <path d={linkedin.iconPath} />
                  </svg>
                  in/brunofilipefs96
                </a>
              </div>
            )}

            {github && (
              <div className={styles.method}>
                <span className={styles.label}>GitHub</span>
                <a
                  className={styles.value}
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                    <path d={github.iconPath} />
                  </svg>
                  brunofilipefs96
                </a>
              </div>
            )}

            <div className={styles.method}>
              <span className={styles.label}>Location</span>
              <span className={styles.value}>{site.location}</span>
            </div>
          </address>

          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </div>
      </div>
    </section>
  );
}
