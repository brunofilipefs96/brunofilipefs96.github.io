import { stackGroups } from '../../content/stack';
import { SectionHeader } from '../ui/SectionHeader';
import styles from './Stack.module.css';

export function Stack() {
  return (
    <section id="stack" className={styles.section} aria-labelledby="stack-title">
      <div className="container">
        <SectionHeader
          eyebrow="Chapter III"
          title="The Arsenal"
          headingId="stack-title"
          description="The tools I reach for, and where I've used them for real."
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
