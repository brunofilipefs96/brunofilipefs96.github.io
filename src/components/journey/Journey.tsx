import type { CSSProperties } from 'react';
import { journey, roadMap } from '../../content/journey';
import type { MilestoneKind } from '../../content/types';
import { useReveal } from '../../hooks/useReveal';
import { Medal } from '../ui/Deco';
import { SectionHeader } from '../ui/SectionHeader';
import { RoadMap } from './RoadMap';
import styles from './Journey.module.css';

const kindLabel: Record<MilestoneKind, string> = {
  education: 'Learning',
  work: 'Work',
  project: 'Project',
};

/** Splits a summary into a visible lead (at least ~90 characters of whole sentences) and the rest. */
function splitLead(text: string): [string, string] {
  const sentences = text.split(/(?<=[.!?])\s+/);
  let lead = '';
  let i = 0;
  while (i < sentences.length && (lead.length < 90 || i === 0)) {
    lead = lead ? `${lead} ${sentences[i]}` : sentences[i];
    i += 1;
  }
  return [lead, sentences.slice(i).join(' ')];
}

export function Journey() {
  const map = useReveal<HTMLDivElement>();
  const list = useReveal<HTMLOListElement>();

  return (
    <section id="journey" className={styles.section} aria-labelledby="journey-title">
      <div className="container">
        <SectionHeader
          eyebrow="Chapter II"
          title="The Road So Far"
          headingId="journey-title"
          description="How I got from curious about computers to building software for a living."
        />

        <div ref={map.ref}>
          <RoadMap data={roadMap} revealed={map.revealed} />
          <RoadMap data={roadMap} revealed={map.revealed} orientation="vertical" />
        </div>

        <ol ref={list.ref} className={`${styles.timeline} ${list.revealed ? styles.revealed : ''}`}>
          {journey.map((milestone, index) => {
            const [lead, rest] = splitLead(milestone.summary);
            return (
              <li
                key={milestone.id}
                className={styles.item}
                style={{ '--i': index } as CSSProperties}
              >
                <div className={styles.when}>
                  <span className={styles.period}>{milestone.period}</span>
                  <span className={styles.kind} data-kind={milestone.kind}>
                    {kindLabel[milestone.kind]}
                    {milestone.current && <span className={styles.now}> · Now</span>}
                  </span>
                </div>

                <div className={styles.entry}>
                  <h3 className={styles.title}>{milestone.title}</h3>
                  {milestone.subtitle && <p className={styles.subtitle}>{milestone.subtitle}</p>}
                  {milestone.award && (
                    <p className={styles.award}>
                      <Medal className={styles.medal} />
                      {milestone.award}
                    </p>
                  )}
                  <p className={styles.summary}>{lead}</p>
                  {rest && (
                    <details className={styles.more}>
                      <summary>Read the rest</summary>
                      <p className={styles.summary}>{rest}</p>
                    </details>
                  )}

                  {milestone.technologies && milestone.technologies.length > 0 && (
                    <ul className={styles.tech}>
                      {milestone.technologies.map((tech) => (
                        <li key={tech} className={styles.techItem}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
