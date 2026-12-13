import type { Project } from '../../content/types';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { FadeImage } from '../ui/FadeImage';
import styles from './SystemArticle.module.css';

interface SystemArticleProps {
  project: Project;
  featured?: boolean;
}

export function SystemArticle({ project, featured = false }: SystemArticleProps) {
  const { detail } = project;

  return (
    <article
      id={project.slug}
      className={`${styles.article} ${featured ? styles.featured : ''}`}
      aria-labelledby={`${project.slug}-title`}
    >
      <header className={styles.head}>
        {project.image && (
          <figure className={styles.media}>
            <div className={styles.mediaFrame}>
              <FadeImage
                src={project.image}
                alt={project.imageAlt ?? project.title}
                loading="lazy"
              />
            </div>
            <figcaption className={styles.plate}>
              Plate I · {project.title}, {project.year.toLowerCase()}
            </figcaption>
          </figure>
        )}

        <div className={styles.intro}>
          <p className={styles.meta}>
            {featured && <span className={styles.flag}>Flagship</span>}
            <span className={styles.status}>{project.status}</span>
            <span className={styles.year}>{project.year}</span>
          </p>
          <h3 id={`${project.slug}-title`} className={styles.title}>
            {project.title}
          </h3>
          <p className={styles.domain}>{project.domain}</p>
          <p className={styles.overview}>{detail?.overview ?? project.summary}</p>

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>Technologies</dt>
              <dd>
                <ul className={styles.tags}>
                  {project.stack.map((tech) => (
                    <li key={tech} className={styles.tag}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className={styles.fact}>
              <dt>My role</dt>
              <dd>{project.roles.join(', ')}</dd>
            </div>
          </dl>

          {project.links.length > 0 && (
            <ul className={styles.links}>
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    className={styles.link}
                    data-kind={link.kind ?? 'website'}
                    href={link.href}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      {detail && (
        <div className={styles.body}>
          {detail.whatIBuilt && detail.whatIBuilt.length > 0 && (
            <section className={styles.block}>
              <h4 className={styles.blockTitle}>What I built</h4>
              <ul className={styles.list}>
                {detail.whatIBuilt.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          <section className={styles.block}>
            <h4 className={styles.blockTitle}>Architecture</h4>
            <ArchitectureDiagram
              layers={detail.architecture.layers}
              description={detail.architecture.description}
              systemTitle={project.title}
            />
          </section>

          {detail.gallery && detail.gallery.length > 0 && (
            <section className={styles.block}>
              <h4 className={styles.blockTitle}>Screenshots</h4>
              <ul className={styles.gallery}>
                {detail.gallery.map((shot) => (
                  <li key={shot.src} className={styles.shot}>
                    <img src={shot.src} alt={shot.alt} loading="lazy" />
                    {shot.caption && <span className={styles.shotCaption}>{shot.caption}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {detail.challenges && detail.lessons ? (
            <div className={styles.twoCol}>
              <section className={styles.block}>
                <h4 className={styles.blockTitle}>Challenges</h4>
                <ul className={styles.list}>
                  {detail.challenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className={styles.block}>
                <h4 className={styles.blockTitle}>Lessons learned</h4>
                <ul className={styles.list}>
                  {detail.lessons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          ) : (
            <>
              {detail.challenges && (
                <section className={styles.block}>
                  <h4 className={styles.blockTitle}>Challenges</h4>
                  <ul className={styles.list}>
                    {detail.challenges.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}
              {detail.lessons && (
                <section className={styles.block}>
                  <h4 className={styles.blockTitle}>Lessons learned</h4>
                  <ul className={styles.list}>
                    {detail.lessons.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}

          {detail.note && (
            <aside className={styles.note}>
              <p className={styles.noteLabel}>{detail.note.label}</p>
              <p className={styles.noteBody}>{detail.note.body}</p>
            </aside>
          )}
        </div>
      )}
    </article>
  );
}
