/**
 * A span of text inside a block. `runs` concatenate directly — no joining
 * spaces. A run holding only "\n" is a line break.
 */
export type Run = {
  t: string;
  /** Emphasis carried over from the source document. */
  b?: true;
  i?: true;
  /** Hyperlink target carried over from the source document. */
  href?: string;
};

/** One point in a policy's list: its words, then anything nested beneath them. */
export type ListItem = { runs: Run[]; blocks: Block[] };

export type Block =
  | { t: "p"; runs: Run[] }
  /** A numbered clause, e.g. `17.1`. Terms documents only. */
  | { t: "clause"; num: string; runs: Run[] }
  /** Sub-heading inside a section, e.g. "2.1 Overall responsibility". */
  | { t: "h3"; text: string; id?: string }
  | { t: "ul"; items: Run[][] }
  /** Definition list — each item leads with the term being defined. */
  | { t: "dl"; items: Run[][] }
  /** A policy's list. Numbered from `start` when it has one, bulleted otherwise. */
  | { t: "list"; start?: number; items: ListItem[] }
  /** A "> " quote in a policy, shown as the design's callout. */
  | { t: "callout"; blocks: Block[] }
  | { t: "table"; head: Run[][]; rows: Run[][][] };

export type Section = {
  id: string;
  heading: string;
  blocks: Block[];
};

export type MetaField = { label: string; value: string };

/** A policy as it is stored, whether in the database or in policies-content.ts. */
export type PolicyRecord = {
  slug: string;
  /** Which group on /policies it sits under — an id from catalog.ts. */
  category: string;
  /** Short display name used in listings and navigation. */
  name: string;
  /** Page heading: display name plus the document-type word. */
  title: string;
  /** What a search result says beneath the title. */
  description: string;
  version: string;
  updated: string;
  owner: string;
  /** Remaining document information, shown at the foot of the page. */
  details: MetaField[];
  /** The policy itself, as Markdown. */
  body: string;
};

/** The same policy with its Markdown read, ready to draw. */
export type PolicyDoc = PolicyRecord & {
  lede: Block[];
  sections: Section[];
};

export type TermsSection = Section & { n: number };

export type TermsDoc = {
  title: string;
  updated: string;
  lede: Block[];
  sections: TermsSection[];
};

export type PolicyEntry = { slug: string; name: string };

export type PolicyCategory = {
  id: string;
  label: string;
  subtitle: string;
};

/** A category with the live policies in it. */
export type PolicyGroup = PolicyCategory & { policies: PolicyEntry[] };
