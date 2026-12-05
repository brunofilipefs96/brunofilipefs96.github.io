import { type MouseEvent, type ReactNode } from 'react';

/* A link that switches between the standard and alternative editions with a
   short "signal switch" transition, then navigates (full page load). */

const STYLE_ID = 'edition-switch-style';
const OVERLAY_CSS = `
.edition-switch-overlay{position:fixed;inset:0;z-index:9999;pointer-events:none;
 background:repeating-linear-gradient(0deg,rgba(255,255,255,0.14) 0 2px,transparent 2px 5px),
 linear-gradient(125deg,#19c8e6,#2f8bff 55%,#b7a6ff);
 background-size:100% 7px,100% 100%;
 animation:editionSwitchIn .5s cubic-bezier(.2,.8,.2,1) forwards, editionScan .5s linear forwards;}
@keyframes editionSwitchIn{0%{opacity:0;transform:scaleY(.5);filter:blur(7px)}
 38%{opacity:1;transform:scaleY(1);filter:blur(0)}100%{opacity:1}}
@keyframes editionScan{to{background-position:0 42px,0 0}}
@media (prefers-reduced-motion: reduce){.edition-switch-overlay{display:none}}
`;

function switchEdition(href: string): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    window.location.href = href;
    return;
  }
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = OVERLAY_CSS;
    document.head.appendChild(style);
  }
  const overlay = document.createElement('div');
  overlay.className = 'edition-switch-overlay';
  document.body.appendChild(overlay);
  window.setTimeout(() => {
    window.location.href = href;
  }, 450);
}

interface EditionLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function EditionLink({ href, className, children, ariaLabel }: EditionLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle new-tab / modified clicks normally.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    switchEdition(href);
  };

  return (
    <a href={href} className={className} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </a>
  );
}
