import type { ArchitectureLayer } from '../../content/types';
import styles from './ArchitectureDiagram.module.css';

interface ArchitectureDiagramProps {
  layers: ArchitectureLayer[];
  description?: string;
  systemTitle: string;
}

export function ArchitectureDiagram({
  layers,
  description,
  systemTitle,
}: ArchitectureDiagramProps) {
  return (
    <figure className={styles.diagram} aria-label={`Architecture of ${systemTitle}`}>
      {description && <figcaption className={styles.caption}>{description}</figcaption>}
      <ol className={styles.layers}>
        {layers.map((layer, index) => (
          <li key={layer.label} className={styles.layer}>
            <p className={styles.layerLabel}>{layer.label}</p>
            <ul className={styles.nodes}>
              {layer.nodes.map((node) => (
                <li
                  key={node.label}
                  className={styles.node}
                  data-kind={node.kind ?? 'app'}
                >
                  {node.label}
                </li>
              ))}
            </ul>
            {index < layers.length - 1 && (
              <span className={styles.connector} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
