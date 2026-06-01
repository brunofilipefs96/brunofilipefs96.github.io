import { useEffect, useMemo, useRef, useState } from 'react';
import { documentedSystems, labProjects } from '../../content/projects';
import { site } from '../../content/site';
import styles from './CommandPalette.module.css';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Command {
  id: string;
  label: string;
  group: 'Go to' | 'Systems' | 'Lab' | 'Actions';
  keywords?: string;
  meta?: string;
  run: () => void;
}

const GROUP_ORDER: Command['group'][] = ['Go to', 'Systems', 'Lab', 'Actions'];

const SECTIONS = [
  { id: 'overview', label: 'Intro' },
  { id: 'systems', label: 'Systems' },
  { id: 'lab', label: 'Lab' },
  { id: 'journey', label: 'Journey' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const isMac =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

function scrollToId(id: string) {
  const el = document.getElementById(id);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', `#${id}`);
}

function openExternal(href: string) {
  window.open(href, '_blank', 'noopener,noreferrer');
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [announce, setAnnounce] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const github = site.socials.find((s) => s.label === 'GitHub');
  const linkedin = site.socials.find((s) => s.label === 'LinkedIn');

  const commands = useMemo<Command[]>(() => {
    const close = () => onOpenChange(false);
    const list: Command[] = [];

    for (const section of SECTIONS) {
      list.push({
        id: `go-${section.id}`,
        label: section.label,
        group: 'Go to',
        keywords: 'section navigate',
        run: () => {
          scrollToId(section.id);
          close();
        },
      });
    }

    for (const project of documentedSystems) {
      list.push({
        id: `sys-${project.slug}`,
        label: project.title,
        group: 'Systems',
        keywords: project.stack.join(' '),
        run: () => {
          scrollToId(project.slug);
          close();
        },
      });
    }

    for (const project of labProjects) {
      list.push({
        id: `lab-${project.slug}`,
        label: project.title,
        group: 'Lab',
        keywords: `${project.stack.join(' ')} ${project.tags?.join(' ') ?? ''}`,
        run: () => {
          scrollToId(project.slug);
          close();
        },
      });
    }

    list.push({
      id: 'action-copy-email',
      label: 'Copy email address',
      group: 'Actions',
      keywords: `${site.email} contact`,
      run: () => {
        navigator.clipboard?.writeText(site.email).catch(() => {});
        setAnnounce('Email address copied to clipboard');
        close();
      },
    });

    if (github) {
      list.push({
        id: 'action-github',
        label: 'Open GitHub',
        group: 'Actions',
        meta: '↗',
        run: () => {
          openExternal(github.href);
          close();
        },
      });
    }

    if (linkedin) {
      list.push({
        id: 'action-linkedin',
        label: 'Open LinkedIn',
        group: 'Actions',
        meta: '↗',
        run: () => {
          openExternal(linkedin.href);
          close();
        },
      });
    }

    return list;
  }, [github, linkedin, onOpenChange]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.group} ${c.keywords ?? ''}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setActiveIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const id = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prevOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (activeIndex >= filtered.length) setActiveIndex(0);
  }, [filtered.length, activeIndex]);

  useEffect(() => {
    const node = listRef.current?.querySelector<HTMLElement>(`#cmd-opt-${activeIndex}`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  if (!open) {
    return (
      <span className="sr-only" role="status" aria-live="polite">
        {announce}
      </span>
    );
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onOpenChange(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[activeIndex]?.run();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (document.activeElement === inputRef.current) closeRef.current?.focus();
      else inputRef.current?.focus();
    }
  };

  return (
    <div className={styles.overlay} onClick={() => onOpenChange(false)}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className={styles.header}>
          <svg className={styles.searchIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            ref={inputRef}
            className={styles.input}
            type="text"
            placeholder="Search or jump to…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={filtered.length ? `cmd-opt-${activeIndex}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={() => onOpenChange(false)}
            aria-label="Close command menu"
          >
            Esc
          </button>
        </div>

        <div className={styles.list} id="cmdk-list" role="listbox" ref={listRef}>
          {filtered.length === 0 ? (
            <p className={styles.empty}>No results</p>
          ) : (
            GROUP_ORDER.map((group) => {
              const items = filtered.filter((c) => c.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} role="group" aria-label={group} className={styles.group}>
                  <p className={styles.groupLabel}>{group}</p>
                  {items.map((command) => {
                    const index = filtered.indexOf(command);
                    const selected = index === activeIndex;
                    return (
                      <div
                        key={command.id}
                        id={`cmd-opt-${index}`}
                        role="option"
                        aria-selected={selected}
                        className={`${styles.option} ${selected ? styles.optionActive : ''}`}
                        onMouseMove={() => setActiveIndex(index)}
                        onClick={() => command.run()}
                      >
                        <span className={styles.optionLabel}>{command.label}</span>
                        {command.meta && <span className={styles.optionMeta}>{command.meta}</span>}
                      </div>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className={styles.footer}>
          <span>
            <kbd className={styles.kbd}>↑</kbd>
            <kbd className={styles.kbd}>↓</kbd> navigate
          </span>
          <span>
            <kbd className={styles.kbd}>↵</kbd> open
          </span>
          <span>
            <kbd className={styles.kbd}>esc</kbd> close
          </span>
          <span className={styles.footerHint}>{isMac ? '⌘K' : 'Ctrl K'}</span>
        </div>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {announce}
      </span>
    </div>
  );
}
