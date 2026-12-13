import { type MouseEvent, type ReactNode } from 'react';
import { switchEdition } from './editionTransition';

interface EditionLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

/** A link between the two editions that plays the switch transition before navigating. */
export function EditionLink({ href, className, children, ariaLabel }: EditionLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle new-tab / modified clicks normally.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    const direction = href === '/' ? 'past' : 'future';
    const x = event.clientX || window.innerWidth / 2;
    const y = event.clientY || window.innerHeight / 2;
    switchEdition(href, direction, x, y);
  };

  return (
    <a href={href} className={className} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </a>
  );
}
