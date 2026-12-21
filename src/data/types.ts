/**
 * Content model for the EBI UNITED site.
 *
 * Every page is a list of typed blocks. The site renders blocks, it never
 * hard-codes copy, so a CMS (or a database) can supply the same shapes later:
 * one page record = one row/document, one block = one component instance.
 * Keep this file and `site.ts` in sync with any CMS schema you build.
 */

export type Locale = 'en' | 'ar';

export interface Link {
  label: string;
  href: string;
}

export interface ProseBlock {
  type: 'prose';
  heading?: string;
  paragraphs: string[];
  /** Optional pull-out line rendered as a rule-separated aside. */
  aside?: string;
}

export interface FactsBlock {
  type: 'facts';
  heading?: string;
  intro?: string;
  items: { label: string; value: string; note?: string; tbc?: string }[];
}

export interface CardsBlock {
  type: 'cards';
  heading?: string;
  intro?: string;
  columns?: 2 | 3 | 4;
  items: {
    title: string;
    text: string;
    href?: string;
    tag?: string;
    /** Renders a small placeholder flag on the card. */
    pending?: boolean;
    /** Placeholder key: the fact still needed before this card can be finished. */
    tbc?: string;
  }[];
}

export interface ListBlock {
  type: 'list';
  heading?: string;
  intro?: string;
  items: { title: string; text?: string; tbc?: string; href?: string; file?: string; download?: string }[];
}

export interface EntitiesBlock {
  type: 'entities';
  heading?: string;
  intro?: string;
  items: {
    name: string;
    legalName?: string;
    location: string;
    text: string;
    href: string;
    meta?: string;
  }[];
}

export interface SectorsBlock {
  type: 'sectors';
  heading?: string;
  intro?: string;
  items: { title: string; text: string; href: string }[];
}

export interface MediaBlock {
  type: 'media';
  heading?: string;
  caption: string;
  alt: string;
  /** Short description of the photograph this frame is reserved for. */
  placeholder: string;
  /** The photograph itself. Absent leaves the reserved plate. */
  src?: string;
  focal?: string;
  fit?: 'cover' | 'contain';
  /** Recorded fact about the image (stock, supplied mockup) kept out of the reader's view. */
  provenance?: string;
  ratio?: '16/9' | '4/3' | '1/1' | '3/2' | '3/4';
  side?: 'start' | 'end';
  /** The band the photograph sits on. */
  ground?: 'white' | 'sand' | 'dark';
}

export interface QuoteBlock {
  type: 'quote';
  text: string;
  attribution?: string;
}

export interface NoticeBlock {
  type: 'notice';
  text: string;
  tone?: 'pending' | 'info';
  /** Placeholder key: the fact still needed before this notice can be removed. */
  tbc?: string;
}

export interface CtaBlock {
  type: 'cta';
  heading: string;
  text: string;
  primary: Link;
  secondary?: Link;
}

export interface FormBlock {
  type: 'form';
  heading?: string;
  intro?: string;
  note?: string;
}

export type Block =
  | ProseBlock
  | FactsBlock
  | CardsBlock
  | ListBlock
  | EntitiesBlock
  | SectorsBlock
  | MediaBlock
  | QuoteBlock
  | NoticeBlock
  | CtaBlock
  | FormBlock;

export interface Page {
  /** '' for the home page, otherwise the path without a leading slash. */
  slug: string;
  /** A company or product page carries its own colour world across the whole page. */
  theme?: 'egypt' | 'uae' | 'rehladone';
  /** <title> and og:title. */
  title: string;
  /** Meta description, 110–165 characters. */
  description: string;
  eyebrow?: string;
  h1: string;
  lede?: string;
  /** A product page shows its own mark at the top of the hero. */
  heroLogo?: { src: string; alt: string };
  /** The group mark in the page's own accent, set as a lockup above the headline. */
  heroMark?: boolean;
  /** A photograph set beside the hero's words, cropped to a portrait column. */
  heroImage?: { src: string; alt: string; focal?: string };
  blocks: Block[];
  /** Legal pages only. */
  updated?: string;
  noindex?: boolean;
}

export interface Nav {
  group: Link[];
  companies: Link[];
  company: Link[];
  legal: Link[];
}
