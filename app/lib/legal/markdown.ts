import { Lexer, lexer, type Token, type Tokens } from "marked";
import { slugify } from "../slug";
import type { Block, ListItem, Run, Section } from "./types";

/**
 * Reads a policy's Markdown into the blocks the policy page draws.
 *
 * The website never turns Markdown into HTML. `marked` only splits the text
 * into tokens, and the handful of shapes below are kept, so nothing a file
 * contains — a `<script>`, a `javascript:` link — can reach a visitor's page.
 *
 * Whatever cannot be shown is reported in `warnings` rather than quietly
 * dropped: these are policies, and a missing line changes what one says. The
 * editor shows those warnings beside the preview, which runs this same code.
 */

export type ParsedPolicy = {
  /** Anything before the first heading. */
  lede: Block[];
  sections: Section[];
  /** Plain-English notes on what could not be shown as written. */
  warnings: string[];
};

const WARNINGS = {
  image: "Pictures are not supported in policies, so they have been left out.",
  html: "The file contains HTML code. Its tags are left out and only the words between them are kept.",
  strike: "Crossed-out text is shown as normal text. Delete it if it should not appear.",
  code: "Text formatted as code is shown as normal text.",
  link: "A link was not a normal web or email address, so only its words are shown.",
  anchor: "A link to another part of the policy has nothing to go to, so only its words are shown.",
  footnote: "Footnotes are not supported, so their markers appear as typed.",
} as const;

type Warn = (kind: keyof typeof WARNINGS) => void;
type Marks = Omit<Run, "t">;

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: "\u00a0",
  ndash: "–",
  mdash: "—",
  copy: "©",
  pound: "£",
};

function decode(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] !== "#") return NAMED_ENTITIES[code.toLowerCase()] ?? whole;
    const hex = code[1].toLowerCase() === "x";
    const point = parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10);
    return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : whole;
  });
}

/** Web and email addresses, and links to elsewhere on this site. */
function safeHref(href: string): string | null {
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href) ? href : null;
}

/** Tags that are often split across a file, or never closed. */
const HTML_TAGS = new Set(
  ("a b i u s p br hr img wbr em strong small sub sup span font div center details table thead tbody " +
    "tr td th ul ol li h1 h2 h3 h4 h5 h6 blockquote pre code style script").split(" ")
);

/**
 * Whether something in angle brackets is HTML, to be left out, or a gap for the
 * reader to fill such as "<name>", which is part of what the policy says.
 */
function isHtmlTag(tag: string, around: string): boolean {
  const name = /^<\/?([a-z][\w-]*)/i.exec(tag)?.[1].toLowerCase();
  if (!name || HTML_TAGS.has(name) || /=\s*["']/.test(tag)) return true;
  // Any other tag is HTML only when it is both opened and closed.
  const partner = tag.startsWith("</") ? `<${name}(?=[\\s>])` : `</${name}\\s*>`;
  return new RegExp(partner, "i").test(around);
}

function inline(tokens: Token[] | undefined, warn: Warn, marks: Marks = {}): Run[] {
  const runs: Run[] = [];
  // A wrapped line in the file is one sentence, not two.
  const text = (value: string) => runs.push({ ...marks, t: decode(value).replace(/\s*\n\s*/g, " ") });

  for (const token of tokens ?? []) {
    switch (token.type) {
      case "strong":
        runs.push(...inline(token.tokens, warn, { ...marks, b: true }));
        break;
      case "em":
        runs.push(...inline(token.tokens, warn, { ...marks, i: true }));
        break;
      case "del":
        warn("strike");
        runs.push(...inline(token.tokens, warn, marks));
        break;
      case "link": {
        const href = safeHref(token.href);
        if (!href) warn("link");
        runs.push(...inline(token.tokens, warn, href ? { ...marks, href } : marks));
        break;
      }
      case "br":
        runs.push({ t: "\n" });
        break;
      case "image":
        warn("image");
        break;
      case "html":
        if (/^<br\s*\/?>$/i.test(token.raw.trim())) runs.push({ t: "\n" });
        else if (token.raw.startsWith("<!--")) break;
        else if (isHtmlTag(token.raw, (tokens ?? []).map((other) => other.raw).join(""))) warn("html");
        else text(token.raw);
        break;
      case "codespan":
        text(token.text);
        break;
      case "checkbox":
        text(token.checked ? "☑ " : "☐ ");
        break;
      default:
        // "text" may itself hold tokens, as it does inside a tight list.
        if ("tokens" in token && token.tokens) runs.push(...inline(token.tokens, warn, marks));
        else text("text" in token ? String(token.text) : token.raw);
    }
  }

  return runs.reduce<Run[]>((merged, run) => {
    const last = merged.at(-1);
    if (
      last && last.t !== "\n" && run.t !== "\n" &&
      last.b === run.b && last.i === run.i && last.href === run.href
    ) {
      last.t += run.t;
    } else {
      merged.push({ ...run });
    }
    return merged;
  }, []);
}

const hasText = (runs: Run[]) => runs.some((run) => run.t.trim() !== "");

export const plainText = (runs: Run[]) =>
  runs.map((run) => run.t).join("").replace(/\s+/g, " ").trim();

/** The words of a heading or table cell, without its marks. */
export const tokenText = (tokens: Token[] | undefined, warn: Warn = () => {}) =>
  plainText(inline(tokens, warn));

/** The same for a phrase not yet split into tokens: "**Director**" → "Director". */
export const inlineText = (markdown: string) => tokenText(Lexer.lexInline(markdown));

function listItem(item: Tokens.ListItem, warn: Warn): ListItem {
  const tokens = item.tokens.filter((token) => token.type !== "space");
  const first = tokens[0]?.type;
  // The point's own words come first — after its tick box, if it has one — and
  // the rest is nested beneath them.
  const words = first === "checkbox" ? 2 : first === "text" || first === "paragraph" ? 1 : 0;
  return {
    runs: inline(tokens.slice(0, words), warn),
    blocks: toBlocks(tokens.slice(words), warn),
  };
}

function toBlocks(tokens: Token[], warn: Warn): Block[] {
  const blocks: Block[] = [];
  const paragraph = (runs: Run[]) => {
    if (hasText(runs)) blocks.push({ t: "p", runs });
  };

  for (const token of tokens) {
    switch (token.type) {
      case "space":
      case "hr":
      case "def":
        break;
      case "heading": {
        const text = tokenText(token.tokens, warn);
        if (text) blocks.push({ t: "h3", text });
        break;
      }
      case "list": {
        const list = token as Tokens.List;
        blocks.push({
          t: "list",
          ...(list.ordered ? { start: Number(list.start) || 1 } : {}),
          items: list.items.map((item) => listItem(item, warn)),
        });
        break;
      }
      case "table": {
        const table = token as Tokens.Table;
        blocks.push({
          t: "table",
          head: table.header.map((cell) => inline(cell.tokens, warn)),
          rows: table.rows.map((row) => row.map((cell) => inline(cell.tokens, warn))),
        });
        break;
      }
      case "blockquote":
        blocks.push({ t: "callout", blocks: toBlocks(token.tokens ?? [], warn) });
        break;
      case "code":
        warn("code");
        // Line by line, so an address block keeps its shape.
        paragraph(
          (token as Tokens.Code).text
            .split("\n")
            .flatMap((line, i) => (i === 0 ? [{ t: line }] : [{ t: "\n" }, { t: line }]))
        );
        break;
      case "html": {
        const words = token.raw.replace(/<!--[\s\S]*?-->/g, "");
        if (!words.trim()) break;
        const kept = words.replace(/<[^>]*>/g, (tag) => {
          if (!isHtmlTag(tag, words)) return tag;
          warn("html");
          return " ";
        });
        paragraph([{ t: decode(kept).replace(/\s+/g, " ").trim() }]);
        break;
      }
      default:
        paragraph(inline([token], warn));
    }
  }

  return blocks;
}

/** Every block in reading order, with those nested inside lists and notes. */
function walk(blocks: Block[], visit: (block: Block) => void) {
  for (const block of blocks) {
    visit(block);
    if (block.t === "callout") walk(block.blocks, visit);
    if (block.t === "list") block.items.forEach((item) => walk(item.blocks, visit));
  }
}

function runsOf(block: Block): Run[][] {
  switch (block.t) {
    case "p":
      return [block.runs];
    case "list":
      return block.items.map((item) => item.runs);
    case "table":
      return [...block.head, ...block.rows.flat()];
    default:
      return [];
  }
}

/** The address most Markdown programs give a heading: "Roles & Rules" → "roles--rules". */
const usualId = (heading: string) =>
  heading.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");

/**
 * Gives each sub-heading an address, then points the policy's links to its own
 * parts at them. A link with nowhere to go becomes plain words.
 */
function linkUp(lede: Block[], sections: Section[], idFor: (heading: string) => string, warn: Warn) {
  const targets = new Map<string, string>();
  const repeats = new Map<string, number>();
  const add = (heading: string, id: string) => {
    const usual = usualId(heading);
    const n = repeats.get(usual) ?? 0;
    repeats.set(usual, n + 1);
    const written = n === 0 ? usual : `${usual}-${n}`;
    if (!targets.has(written)) targets.set(written, id);
  };

  const ids = new Set(sections.map((section) => section.id));
  const addSubHeading = (block: Block) => {
    if (block.t !== "h3") return;
    block.id = idFor(block.text);
    ids.add(block.id);
    add(block.text, block.id);
  };
  walk(lede, addSubHeading);
  for (const section of sections) {
    add(section.heading, section.id);
    walk(section.blocks, addSubHeading);
  }

  const follow = (block: Block) => {
    for (const run of runsOf(block).flat()) {
      if (!run.href?.startsWith("#")) continue;
      let written = run.href.slice(1).toLowerCase();
      try {
        written = decodeURIComponent(written);
      } catch {
        // A stray "%" in the link: look for it as it is.
      }
      const id = targets.get(written) ?? (ids.has(written) ? written : undefined);
      if (id) run.href = `#${id}`;
      else {
        delete run.href;
        warn("anchor");
      }
    }
  };
  walk(lede, follow);
  sections.forEach((section) => walk(section.blocks, follow));
}

/** Splits a policy at its highest level of heading, whichever level that is. */
export function parsePolicyBody(markdown: string): ParsedPolicy {
  const seen = new Set<keyof typeof WARNINGS>();
  const warn: Warn = (kind) => seen.add(kind);

  const tokens = lexer(markdown);
  if (/\[\^[^\]]+\]/.test(markdown)) warn("footnote");

  const depths = tokens.flatMap((token) => (token.type === "heading" ? [token.depth as number] : []));
  const top = Math.min(...depths);

  const lede: Token[] = [];
  const parts: { heading: string; tokens: Token[] }[] = [];

  for (const token of tokens) {
    if (token.type === "heading" && token.depth === top) {
      const heading = tokenText(token.tokens, warn);
      if (heading) parts.push({ heading, tokens: [] });
    } else {
      (parts.at(-1)?.tokens ?? lede).push(token);
    }
  }

  // Two sections headed "Review" still need an address each.
  const taken = new Set<string>();
  const idFor = (heading: string) => {
    const base = slugify(heading).slice(0, 48) || "section";
    let id = base;
    for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
    taken.add(id);
    return id;
  };

  // The sections take their addresses first, so a sub-heading never changes one
  // that is already linked to.
  const sections = parts.map((part) => ({
    id: idFor(part.heading),
    heading: part.heading,
    blocks: toBlocks(part.tokens, warn),
  }));
  const opening = toBlocks(lede, warn);
  linkUp(opening, sections, idFor, warn);

  return { lede: opening, sections, warnings: [...seen].map((kind) => WARNINGS[kind]) };
}
