import { lexer, type Token, type Tokens } from "marked";
import { POLICY_CATEGORIES, nameFromTitle } from "./catalog";
import { inlineText, tokenText } from "./markdown";
import type { MetaField, PolicyRecord } from "./types";

/**
 * Reads an uploaded .md file into the policy editor's fields.
 *
 * A policy file usually opens with its title and a few lines about itself —
 * "Version: 1.2", "Owner: Director" — written as front matter, as plain lines,
 * as a bulleted list or as a small table. Those belong in the page's header
 * rather than its text, so they are lifted out; everything after them is the
 * policy's body, untouched.
 *
 * Only labels in the lists below are recognised in the text itself, so an
 * ordinary opening sentence with a colon in it stays where it is.
 */

export type ImportedPolicy = Partial<Omit<PolicyRecord, "slug">> & { body: string };

type Field = "title" | "name" | "description" | "category" | "version" | "updated" | "owner";

const FIELD_LABELS: Record<string, Field> = {
  title: "title",
  name: "name",
  description: "description",
  category: "category",
  version: "version",
  "version number": "version",
  updated: "updated",
  date: "updated",
  "last updated": "updated",
  "last reviewed": "updated",
  "effective date": "updated",
  "date updated": "updated",
  "issue date": "updated",
  prepared: "updated",
  owner: "owner",
  "policy owner": "owner",
  "document owner": "owner",
};

/**
 * A file may give several dates. The page shows when the policy was last
 * changed, so these beat a review or effective date wherever they come.
 */
const DATE_RANK: Record<string, number> = {
  "last updated": 2,
  updated: 2,
  "date updated": 2,
  "last reviewed": 1,
};
const dateRank = (label: string) => DATE_RANK[keyOf(label)] ?? 0;

/** Shown under "Document details" at the foot of the page. */
const DETAIL_LABELS = new Set([
  "status",
  "approval status",
  "applies to",
  "related to",
  "related documents",
  "next review",
  "next review due",
  "next review date",
  "review date",
  "approved by",
  "author",
  "classification",
]);

/** Only in front matter, where any label goes, and never worth showing. */
const IGNORED_LABELS = new Set(["slug", "layout", "tags", "draft"]);

/** Takes off the quotes around a value, but not an apostrophe that ends one. */
const clean = (text: string) => text.trim().replace(/^(["'])(.*)\1$/, "$2").trim();

/** "2026-06-22" → "22 June 2026", the way the site writes dates. */
function displayDate(value: string): string {
  const iso = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(value);
  if (!iso) return value;
  const date = new Date(`${iso[1]}-${iso[2]}-${iso[3]}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** "Simtec Consult - Access Control Policy" → "Access Control Policy". */
function withoutCompany(title: string): string {
  return title
    .replace(/^simtec( consult)?( ltd| limited)?\s*[-–—:|]\s*/i, "")
    .replace(/\s*[-–—:|]\s*simtec( consult)?( ltd| limited)?$/i, "")
    .trim();
}

/** How a label is looked up: "Last_Updated" and "last updated" are the same one. */
const keyOf = (label: string) =>
  label.toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();

const fieldFor = (key: string): Field | undefined =>
  Object.hasOwn(FIELD_LABELS, key) ? FIELD_LABELS[key] : undefined;

const isKnown = (label: string) => {
  const key = keyOf(label);
  return fieldFor(key) !== undefined || DETAIL_LABELS.has(key);
};

type Collected = {
  fields: Partial<Record<Field, string>>;
  details: MetaField[];
  /** What the file called the date now in `fields.updated`. */
  dateLabel?: string;
};

function addDetail(into: Collected, label: string, value: string) {
  const shown = label.replace(/[_-]+/g, " ").trim();
  if (shown && value) into.details.push({ label: shown[0].toUpperCase() + shown.slice(1), value });
}

/** Files the value under the right field. False when the label is not one we know. */
function collect(into: Collected, label: string, value: string, anyLabel = false): boolean {
  const key = keyOf(label);
  const field = fieldFor(key);
  const held = field && into.fields[field];

  if (field && value && !held) {
    into.fields[field] = value;
    if (field === "updated") into.dateLabel = label;
    return true;
  }
  // A better date takes the place of the one found first, which is kept below.
  if (field === "updated" && value && held && dateRank(label) > dateRank(into.dateLabel ?? "")) {
    addDetail(into, into.dateLabel ?? "Date", held);
    into.fields.updated = value;
    into.dateLabel = label;
    return true;
  }
  if (anyLabel && IGNORED_LABELS.has(key)) return true;
  if (!anyLabel && !isKnown(label)) return false;

  // A second date or a second title is still information, so it is kept too.
  addDetail(into, label, value);
  return true;
}

/** Takes the `---` block off the top, when there is one. */
function readFrontMatter(text: string, into: Collected): string {
  const match = /^---[ \t]*\n([\s\S]*?)\n(?:---|\.\.\.)[ \t]*(?:\n|$)/.exec(text);
  if (!match) return text;

  const entries: { label: string; values: string[]; list: boolean }[] = [];
  for (const [i, line] of match[1].split("\n").entries()) {
    const pair = /^([A-Za-z][\w -]*):\s*(.*)$/.exec(line);
    const entry = entries.at(-1);

    if (pair) {
      const value = pair[2].trim();
      const list = /^\[(.*)\]$/.exec(value);
      entries.push({ label: pair[1], values: list ? list[1].split(",") : [value], list: list !== null });
    } else if (entry && /^\s*-\s+\S/.test(line)) {
      entry.values.push(line.replace(/^\s*-\s+/, ""));
      entry.list = true;
    } else if (entry && /^\s+\S/.test(line)) {
      // Wrapped text, indented beneath its label.
      entry.values.push(line);
    } else if (line.trim() || i === 0) {
      // Not settings after all: the file simply opens with a dividing line.
      return text;
    }
  }

  for (const { label, values, list } of entries) {
    const useful = values.map((value) => value.trim()).filter((value) => value && !/^[>|][+-]?$/.test(value));
    const value = list ? useful.map(clean).filter(Boolean).join(", ") : clean(useful.join(" "));
    collect(into, label, value, true);
  }
  return text.slice(match[0].length);
}

/**
 * Files a two-column table whose labels are mostly ones we know. Any other — a
 * review history, say — is part of the policy, so it is refused and stays put.
 */
function collectTable(into: Collected, table: Tokens.Table): boolean {
  if (table.header.length !== 2) return false;
  const [head, ...rows] = [table.header, ...table.rows].map(([label, value]) => ({
    label: tokenText(label.tokens).replace(/:$/, ""),
    value: tokenText(value.tokens),
  }));

  // "Version | Date" heads a history; "Version | 1.2" is itself a detail.
  if (isKnown(head.label) && isKnown(head.value)) return false;
  // A row of dashes is only filler, but a value with no label cannot be filed.
  const hasWords = (text: string) => /[\p{L}\p{N}]/u.test(text);
  const filled = rows.filter(({ label, value }) => hasWords(label) || hasWords(value));
  if (filled.length === 0 || filled.some(({ label }) => !hasWords(label))) return false;
  if (filled.filter(({ label }) => isKnown(label)).length * 2 < filled.length) return false;

  // The top row is usually just "Field | Value".
  for (const { label, value } of isKnown(head.label) ? [head, ...filled] : filled) {
    collect(into, label, value, true);
  }
  return true;
}

const RULE = /^\s*([-*_])(\s*\1){2,}\s*$/;
const BULLET = /^\s*(?:[-*+]|\d+[.)])\s+/;
/** A line that starts something new, so cannot be the rest of the one above. */
const NEW_BLOCK = /^\s*(?:#{1,6}\s|>|\||```|~~~|<|!\[)/;
const LABELLED = /^([A-Za-z][A-Za-z ]{1,30}?)\s*:\s*(.*)$/;

/** A line's words, without its bullet or marks: "- **Version: 1**" → "Version: 1". */
const wordsOf = (line: string) => inlineText(line.replace(BULLET, "").replace(/(?:\\|\s+)$/, ""));

const opensDetail = (line: string) => {
  const pair = LABELLED.exec(wordsOf(line));
  return pair !== null && isKnown(pair[1]);
};

const NEXT_LABEL = new RegExp(
  `(\\s*[|;,·•]\\s*|\\s+)(${[...Object.keys(FIELD_LABELS), ...DETAIL_LABELS]
    .sort((a, b) => b.length - a.length)
    .join("|")})\\s*:(?=\\s|$)`,
  "gi"
);

/** "Owner: Director | Version: 1.0" → both pairs. Null when it opens with no label we know. */
function pairsIn(words: string): MetaField[] | null {
  const first = LABELLED.exec(words);
  if (!first || !isKnown(first[1])) return null;

  const pairs: MetaField[] = [];
  let label = first[1];
  let from = words.length - first[2].length;
  for (const next of words.matchAll(NEXT_LABEL)) {
    if (next.index < from) continue;
    // With only a space between them, "Title: Data Classification: Rules" is
    // one value, and so is a label's name used in the middle of a sentence.
    const field = fieldFor(keyOf(label));
    const freeText = field === "title" || field === "name" || field === "description";
    if (!next[1].trim() && (freeText || !/^[A-Z]/.test(next[2]))) continue;

    pairs.push({ label, value: words.slice(from, next.index).trim() });
    label = next[2];
    from = next.index + next[0].length;
  }
  pairs.push({ label, value: words.slice(from).trim() });
  return pairs;
}

/** Whether `next` is the rest of the value on `line`, rather than the policy's first sentence. */
function carriesOn(label: string, value: string, line: string, next: string | undefined): boolean {
  if (!next?.trim() || /(?:\\|\s{2})$/.test(line)) return false;
  if (NEW_BLOCK.test(next) || RULE.test(next) || BULLET.test(next)) return false;
  const words = wordsOf(next);
  if (LABELLED.test(words)) return false;
  // These are never long enough to wrap.
  if (["version", "updated"].includes(fieldFor(keyOf(label)) ?? "")) return false;

  if (/^\s{2,}/.test(next) || /^\p{Ll}/u.test(words)) return true;
  if (/[.!?]$/.test(value)) return false;
  return /(?:[,;&/(–-]|\b(?:and|or|of|the|to|for|in|at|by|with))$/i.test(value) ||
    line.length >= 60 || !/[.!?:]$/.test(words);
}

/** Reads the "Version: 1.2" lines, or a two-column table of them, off the top. */
function readOpeningLines(text: string, into: Collected): string {
  const lines = text.split("\n");
  let at = 0;
  let kept = 0;

  while (at < lines.length) {
    const line = lines[at];

    if (!line.trim() || /^\s*<!--.*-->\s*$/.test(line)) {
      at++;
      continue;
    }

    // A dividing line often closes this part of the file, and may open it too.
    if (RULE.test(line)) {
      at++;
      if (kept === 0) continue;
      kept = at;
      break;
    }

    const pairs = pairsIn(wordsOf(line));
    if (pairs) {
      const last = pairs[pairs.length - 1];
      let end = at + 1;

      if (last.value) {
        while (carriesOn(last.label, last.value, lines[end - 1], lines[end])) {
          last.value += ` ${wordsOf(lines[end++])}`;
        }
      } else {
        const list = readListBeneath(lines, end);
        if (list) {
          last.value = list.value;
          end = list.end;
        } else {
          // Nothing given is fine, but a label for something this cannot read
          // has to stay with it.
          const next = lines.slice(end).find((other) => other.trim());
          if (next && !opensDetail(next) && !RULE.test(next) && !/^\s*#{1,6}\s/.test(next)) {
            if (!carriesOn(last.label, "", line, lines[end])) break;
            do last.value += ` ${wordsOf(lines[end++])}`;
            while (carriesOn(last.label, last.value, lines[end - 1], lines[end]));
            last.value = last.value.trim();
          }
        }
      }

      for (const { label, value } of pairs) collect(into, label, value);
      kept = at = end;
      continue;
    }

    const table = lexer(lines.slice(at).join("\n"))[0];
    if (table?.type !== "table" || !collectTable(into, table as Tokens.Table)) break;
    kept = at += table.raw.trimEnd().split("\n").length;
  }

  return lines.slice(kept).join("\n");
}

/** The bullet points under a label that has nothing beside it, as one value. */
function readListBeneath(lines: string[], from: number): { value: string; end: number } | null {
  const items: string[] = [];
  let end = from;
  for (let at = from; at < lines.length; at++) {
    const line = lines[at];
    if (!line.trim()) continue;
    if (RULE.test(line)) break;
    if (BULLET.test(line)) {
      if (opensDetail(line)) break;
      items.push(wordsOf(line));
    } else if (items.length > 0 && at === end && !NEW_BLOCK.test(line) && !opensDetail(line)) {
      items[items.length - 1] += ` ${wordsOf(line)}`;
    } else break;
    end = at + 1;
  }
  if (items.length === 0) return null;
  return { value: items.join(items.some((item) => item.includes(",")) ? "; " : ", "), end };
}

const rawOf = (tokens: Token[]) => tokens.map((token) => token.raw).join("");

/** A logo or badge on its own: nothing but pictures. */
function isPicture(token: Token): boolean {
  if (token.type === "html") return /<img\b/i.test(token.raw) && !token.raw.replace(/<[^>]*>/g, "").trim();
  if (token.type !== "paragraph") return false;
  const onlyPictures = (tokens: Token[]): boolean =>
    tokens.every(
      (inner) =>
        inner.type === "image" ||
        (inner.type === "link" && onlyPictures(inner.tokens ?? [])) ||
        (inner.type === "text" && !inner.raw.trim())
    );
  return onlyPictures(token.tokens ?? []);
}

/**
 * Takes the document's title off the top: its first heading, if nothing but
 * comments, pictures and dividing lines come before it. Pictures go back in the
 * text, so that the editor is told they cannot be shown.
 */
function readTitle(text: string): { title: string; pictures: string; rest: string } | null {
  const tokens = lexer(text);
  const index = tokens.findIndex(
    (token) =>
      !["space", "hr"].includes(token.type) &&
      !(token.type === "html" && !token.raw.replace(/<!--[\s\S]*?-->/g, "").trim()) &&
      !isPicture(token)
  );
  const first = tokens[index];
  if (first?.type !== "heading" || first.depth !== 1) return null;

  const title = tokenText(first.tokens);
  if (!title) return null;
  return {
    title,
    pictures: tokens.slice(0, index).filter(isPicture).map((token) => `${token.raw.trim()}\n\n`).join(""),
    rest: rawOf(tokens.slice(index + 1)),
  };
}

export function importPolicy(file: string): ImportedPolicy {
  const into: Collected = { fields: {}, details: [] };

  let text = file.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  text = readFrontMatter(text, into);

  // The details usually follow the title, but may come before it, or both.
  let heading = readTitle(text);
  if (!heading) {
    text = readOpeningLines(text, into);
    heading = readTitle(text);
  }
  if (heading) text = heading.pictures + readOpeningLines(heading.rest, into);

  const { fields, details } = into;
  const title = withoutCompany(heading?.title ?? fields.title ?? "");
  const category = POLICY_CATEGORIES.find(({ id, label }) =>
    [id, label.toLowerCase()].includes((fields.category ?? "").toLowerCase())
  );

  // Only what the file actually says, so that uploading a newer copy of a
  // policy leaves the other fields as they were. See `mergeDetails` for the
  // list of details.
  return {
    body: text.replace(/^\s*\n/, "").trimEnd() + "\n",
    ...(title ? { title, name: fields.name ?? nameFromTitle(title) } : {}),
    ...(fields.description ? { description: fields.description } : {}),
    ...(category ? { category: category.id } : {}),
    ...(fields.version ? { version: fields.version.replace(/^v(?:ersion)?\s*(?=\d)/i, "") } : {}),
    ...(fields.updated ? { updated: displayDate(fields.updated) } : {}),
    ...(fields.owner ? { owner: fields.owner } : {}),
    ...(details.length > 0 ? { details } : {}),
  };
}

/**
 * The saved details with a newer file's laid over them. One the file does not
 * mention is kept, and named in `kept` so the editor can say so.
 */
export function mergeDetails(
  saved: MetaField[],
  imported: MetaField[]
): { details: MetaField[]; kept: string[] } {
  const inFile = new Set(imported.map(({ label }) => keyOf(label)));
  const before = new Set(saved.map(({ label }) => keyOf(label)));
  const kept = saved.filter(({ label }) => !inFile.has(keyOf(label)));

  // Each stays where it was in the list; whatever is new goes at the end.
  const placed = new Set<string>();
  const details = saved.flatMap((detail) => {
    const key = keyOf(detail.label);
    if (!inFile.has(key)) return [detail];
    if (placed.has(key)) return [];
    placed.add(key);
    return imported.filter(({ label }) => keyOf(label) === key);
  });
  return {
    details: [...details, ...imported.filter(({ label }) => !before.has(keyOf(label)))],
    kept: kept.map(({ label }) => label).filter(Boolean),
  };
}

/**
 * The words in a file. Most are UTF-8; Windows programs also write UTF-16 and
 * their own older format, in which "£" and curly quotes would otherwise be lost.
 * `converted` is true when the format had to be worked out.
 */
export function readFileText(buffer: ArrayBuffer): { text: string; converted: boolean } {
  const bytes = new Uint8Array(buffer);
  const as = (format: string) => ({ text: new TextDecoder(format).decode(bytes), converted: true });

  if (bytes[0] === 0xff && bytes[1] === 0xfe) return as("utf-16le");
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return as("utf-16be");

  // UTF-16 with no marker: every other byte of plain English is empty.
  const sample = bytes.subarray(0, 2000);
  const empty = [0, 0];
  sample.forEach((byte, i) => {
    if (byte === 0) empty[i % 2]++;
  });
  if (empty[1] > sample.length / 4) return as("utf-16le");
  if (empty[0] > sample.length / 4) return as("utf-16be");

  try {
    return { text: new TextDecoder("utf-8", { fatal: true }).decode(bytes), converted: false };
  } catch {
    return as("windows-1252");
  }
}
