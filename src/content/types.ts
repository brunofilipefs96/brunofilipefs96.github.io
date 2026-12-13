export type ProjectTier = 'flagship' | 'selected' | 'lab' | 'archive';

export type ProjectCategory = 'Product' | 'Engineering' | 'Lab';

export type ProjectLinkKind = 'live' | 'repo' | 'demo' | 'website';

export interface ProjectLink {
  label: string;
  href: string;
  kind?: ProjectLinkKind;
  external?: boolean;
}

export interface MediaItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface ArchitectureNode {
  label: string;
  kind?: 'role' | 'app' | 'data' | 'service';
}

export interface ArchitectureLayer {
  label: string;
  nodes: ArchitectureNode[];
}

export interface SystemNote {
  label: string;
  body: string;
}

export interface SystemDetail {
  overview: string;
  whatIBuilt?: string[];
  architecture: {
    description?: string;
    layers: ArchitectureLayer[];
  };
  challenges?: string[];
  lessons?: string[];
  note?: SystemNote;
  gallery?: MediaItem[];
}

export interface Project {
  slug: string;
  title: string;
  tier: ProjectTier;
  category: ProjectCategory;
  domain: string;
  year: string;
  status: string;
  summary: string;
  roles: string[];
  stack: string[];
  tags?: string[];
  image?: string;
  imageAlt?: string;
  links: ProjectLink[];
  detail?: SystemDetail;
}

export type MilestoneKind = 'education' | 'work' | 'project';

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  kind: MilestoneKind;
  summary: string;
  technologies?: string[];
  current?: boolean;
  /** Short place name and year shown on the journey map. */
  map: { place: string; year: string };
}

export interface StackConnection {
  label: string;
  href?: string;
}

export interface StackGroup {
  id: string;
  name: string;
  items: string[];
  usage: string;
  connections: StackConnection[];
}

export interface AboutContent {
  portrait?: string;
  portraitAlt?: string;
  paragraphs: string[];
  currentlyLearning: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  iconPath: string;
}

export interface SiteContent {
  name: string;
  role: string;
  intro: string;
  headline: string;
  positioning: string;
  supportingLine: string;
  availability: string;
  location: string;
  email: string;
  socials: SocialLink[];
}
