import { documentedSystems, flagshipProject } from '../../content/projects';
import { SectionHeader } from '../ui/SectionHeader';
import { SystemArticle } from './SystemArticle';
import styles from './Systems.module.css';

export function Systems() {
  return (
    <section id="systems" className={styles.section} aria-labelledby="systems-title">
      <div className="container">
        <SectionHeader
          eyebrow="Systems I've built"
          title="Projects, documented as systems"
          headingId="systems-title"
          description="The work I care about most: what each system is, how it's put together, and what I learned building it."
        />

        <div className={styles.articles}>
          {documentedSystems.map((project) => (
            <SystemArticle
              key={project.slug}
              project={project}
              featured={project.slug === flagshipProject?.slug}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
