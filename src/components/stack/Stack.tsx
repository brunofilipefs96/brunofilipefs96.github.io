import { stackGroups } from '../../content/stack';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './Stack.module.css';

export function Stack() {
  return (
    <section id="stack" className={styles.section} aria-labelledby="stack-title">
      <div className="container">
        <SectionHeader
          eyebrow="What I work with"
          title="My stack, through real work"
          headingId="stack-title"
          description="Grouped by area, with a short note on how and where I use each one."
        />

        <div className={styles.groups}>
          {stackGroups.map((group) => (
            <article key={group.id} className={styles.group}>
              <div className={styles.aside}>
                <h3 className={styles.name}>{group.name}</h3>
                <ul className={styles.items}>
                  {group.items.map((item) => (
                    <li key={item} className={styles.item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.detail}>
                <p className={styles.usage}>{group.usage}</p>
                {group.connections.length > 0 && (
                  <p className={styles.connections}>
                    <span className={styles.connectionsLabel}>Used in</span>
                    {group.connections.map((connection) =>
                      connection.href ? (
                        <a
                          key={connection.label}
                          className={styles.connection}
                          href={connection.href}
                        >
                          {connection.label}
                        </a>
                      ) : (
                        <span key={connection.label} className={styles.connection}>
                          {connection.label}
                        </span>
                      ),
                    )}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
