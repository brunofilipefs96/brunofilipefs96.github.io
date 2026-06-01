import { site } from '../../content/site';

interface SocialLinksProps {
  className?: string;
  size?: number;
}

export function SocialLinks({ className, size = 24 }: SocialLinksProps) {
  return (
    <ul className={className}>
      {site.socials.map((social) => (
        <li key={social.href}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on ${social.label}`}
          >
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d={social.iconPath} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
