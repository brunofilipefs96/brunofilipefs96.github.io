import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
}

export function SectionHeader({ eyebrow, title, description, headingId }: SectionHeaderProps) {
  return (
    <div className={styles.header}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={headingId} className={styles.title}>
        {title}
      </h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
