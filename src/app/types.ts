export type Language = 'en' | 'ru';
export type Page = 'workflow' | 'tools' | 'rhythm' | 'lost';
export type ViewMode = 'cards' | 'table';

export interface MethodologyStep {
  title: string;
  description: string;
  link?: string;
}

export interface ResourceLink {
  label: string;
  url: string;
}

export interface InternalLink {
  label: string;
  to: string;
}

export interface Stage {
  number: string;
  title: string;
  subtitle: string;
  productExpectation: string;
  designerExpectation: string;
  result: string;
  resultLabel: string;
  productRole: string;
  designerRole: string;
  isCore?: boolean;
  coreLabel?: string;
  methodLabel?: string;
  methodology?: MethodologyStep[];
  resourceLink?: ResourceLink;
  hint?: InternalLink;
  rules?: { label: string; steps: MethodologyStep[] };
}

export interface GlossaryTerm {
  id: string;
  term: Record<Language, string>;
  match: string[];
  def: Record<Language, string>;
}

export interface Tool {
  id: string;
  name: string | Record<Language, string>;
  status: 'live' | 'wip';
  description: Record<Language, string>;
  stages?: string[];
  commands?: string[];
  links?: { label: Record<Language, string>; url: string }[];
  internal?: 'calculator';
  setup?: { label: Record<Language, string>; steps: { title: Record<Language, string>; description: Record<Language, string>; link?: string }[] };
}

export interface LostRowItem {
  label: Record<Language, string>;
  text: Record<Language, string>;
  meta?: Record<Language, string>;
  emoji?: string;
  to?: string;
  href?: string;
}

export interface LostHeading {
  heading: Record<Language, string>;
}

export type LostItem = LostRowItem | LostHeading;

export interface LostSection {
  id: string;
  title: Record<Language, string>;
  intro?: Record<Language, string>;
  items: LostItem[];
}
