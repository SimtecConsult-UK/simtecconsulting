"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CharCount } from "../../CharCount";
import { Banners, DeleteFooter, FilePicker, TextAreaField, TextField } from "../../EditorUI";
import { AddressField } from "../../SeoFields";
import { statusLabel, useEditorDraft } from "../../useEditorDraft";
import { PolicyArticle } from "../../../components/legal/PolicyArticle";
import { slugify } from "../../../lib/slug";
import { POLICY_CATEGORIES, nameFromTitle } from "../../../lib/legal/catalog";
import {
  importPolicy,
  mergeDetails,
  readFileText,
  type ImportedPolicy,
} from "../../../lib/legal/import";
import { parsePolicyBody } from "../../../lib/legal/markdown";
import { policyHref } from "../../../lib/sections";
import { deletePolicy, savePolicy, type PolicyInput } from "./actions";
import { LIMITS, PINNED_REASON, isPinned, policyTooLong } from "./limits";
import "../../../components/legal/legal.css";

const BLANK: PolicyInput = {
  id: null,
  slug: "",
  category: "",
  name: "",
  title: "",
  description: "",
  version: "",
  updated: "",
  owner: "",
  details: [],
  body: "",
  status: "draft",
};

/** Far larger than any policy; a file beyond it is not one. */
const MAX_FILE_BYTES = 1024 * 1024;

/**
 * What an upload can fill in, as named in the note that follows it. The ones
 * marked `check` head the page, so a file without them is worth pointing out.
 */
const IMPORTED: { key: keyof ImportedPolicy; name: string; check?: true }[] = [
  { key: "title", name: "title", check: true },
  { key: "version", name: "version", check: true },
  { key: "updated", name: "updated date", check: true },
  { key: "owner", name: "owner", check: true },
  { key: "category", name: "category" },
  { key: "details", name: "document details" },
  { key: "description", name: "search description" },
];

type Fields = Partial<PolicyInput>;
/** What the last upload wrote, and what was there before it. */
type LastUpload = { before: Fields; wrote: Fields };

const pick = (from: PolicyInput, keys: string[]): Fields =>
  Object.fromEntries(keys.map((key) => [key, from[key as keyof PolicyInput]]));

/**
 * Lays an uploaded file over the draft. Whatever an earlier unsaved upload put
 * there is taken back first, so that choosing the wrong file and then the right
 * one leaves nothing of the wrong one behind. Anything typed since is kept.
 */
function applyUpload(draft: PolicyInput, last: LastUpload | null, imported: ImportedPolicy) {
  // Compared by content: the details are a list, rebuilt on every upload.
  const written = (key: string, from?: Fields) => JSON.stringify(from?.[key as keyof PolicyInput]);
  const undone = Object.keys(last?.wrote ?? {}).filter(
    (key) => written(key, draft) === written(key, last?.wrote)
  );
  const base: PolicyInput = { ...draft, ...(last ? pick(last.before as PolicyInput, undone) : {}) };

  const { name, details, ...fields } = imported;
  const merged = details ? mergeDetails(base.details, details) : null;
  const wrote: Fields = {
    ...fields,
    // An existing policy keeps the short name chosen for the list.
    ...(name && !base.name ? { name } : {}),
    ...(merged ? { details: merged.details } : {}),
  };
  return {
    draft: { ...base, ...wrote },
    last: { before: pick(base, Object.keys(wrote)), wrote },
    kept: merged ? merged.kept : base.details.map(({ label }) => label).filter(Boolean),
  };
}

function describeImport(
  fileName: string,
  imported: ImportedPolicy,
  { kept, converted }: { kept: string[]; converted: boolean }
): string {
  const found = IMPORTED.filter(({ key }) => key in imported);
  const missing = IMPORTED.filter(({ key, check }) => check && !(key in imported));
  const list = (items: typeof IMPORTED) => items.map(({ name }) => name).join(", ");

  return (
    `Read ${fileName}. Filled in: ${["policy text", list(found)].filter(Boolean).join(", ")}.` +
    (missing.length > 0
      ? ` Not found in the file, so check these yourself: ${list(missing)}.`
      : "") +
    (kept.length > 0
      ? ` Document details not in the file were kept, so remove any that no longer apply: ${kept.join(", ")}.`
      : "") +
    (converted
      ? " The file was saved in an older text format, so check that symbols such as £ look right."
      : "") +
    " Nothing is saved until you press a button above."
  );
}

export function PolicyEditor({ policy }: { policy: (PolicyInput & { id: string }) | null }) {
  const {
    draft,
    setDraft,
    set,
    edit,
    status,
    error,
    setError,
    pending,
    confirmDelete,
    save,
    remove,
  } = useEditorDraft<PolicyInput>(policy ?? BLANK);

  const [view, setView] = useState<"write" | "preview">(policy ? "preview" : "write");
  const [note, setNote] = useState<string | null>(null);

  const [lastUpload, setLastUpload] = useState<LastUpload | null>(null);

  const parsed = useMemo(() => parsePolicyBody(draft.body), [draft.body]);
  const tooLong = policyTooLong(draft);
  const pinned = policy !== null && isPinned(policy.slug);
  const live = draft.status === "published";
  const slug = policy?.slug ?? slugify(draft.slug || draft.title);

  const upload = async (file: File) => {
    setError(null);
    setNote(null);
    if (!/\.(md|markdown|txt)$/i.test(file.name)) {
      setError("Choose a Markdown file — its name ends in .md. Word and PDF files cannot be read here.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError("That file is over 1 MB, which is too large to be a policy.");
      return;
    }

    let imported: ImportedPolicy;
    let converted: boolean;
    try {
      const contents = readFileText(await file.arrayBuffer());
      converted = contents.converted;
      imported = importPolicy(contents.text);
    } catch (problem) {
      console.error(problem);
      setError(`${file.name} could not be read, so nothing has changed. You can paste its text below instead.`);
      return;
    }
    if (!imported.body.trim()) {
      setError(`${file.name} has no policy text in it.`);
      return;
    }

    const { last, kept } = applyUpload(draft, lastUpload, imported);
    edit((current) => applyUpload(current, lastUpload, imported).draft);
    setLastUpload(last);
    setNote(describeImport(file.name, imported, { kept, converted }));
    setView("preview");
  };

  const submit = (next: PolicyInput["status"]) => {
    save(
      () => savePolicy({ ...draft, status: next, slug }),
      () => {
        setDraft((current) => ({ ...current, status: next }));
        setNote(null);
        setLastUpload(null);
      }
    );
  };

  const setDetail = (index: number, change: Partial<PolicyInput["details"][number]>) =>
    set(
      "details",
      draft.details.map((detail, i) => (i === index ? { ...detail, ...change } : detail))
    );

  return (
    <div className="cms-page cms-page--narrow">
      <Link href="/admin/policies" className="cms-link-btn">
        ← All policies
      </Link>

      <div className="cms-editor-head">
        <input
          className="cms-title-input"
          value={draft.title}
          onChange={(event) => set("title", event.target.value)}
          placeholder="Policy title"
          aria-label="Policy title"
        />

        <div className="cms-editor-head-row">
          <span className="cms-mono">
            {statusLabel(
              status,
              !policy ? "Not saved yet" : live ? `Live at ${policyHref(slug)}` : "Draft — not on the site"
            )}
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <CharCount value={draft.title.length} limit={LIMITS.title} />
            {!pinned && (
              <button
                type="button"
                className="cms-btn cms-btn--secondary"
                onClick={() => submit("draft")}
                disabled={pending || tooLong !== null}
              >
                {pending ? "Saving…" : live ? "Unpublish" : "Save draft"}
              </button>
            )}
            <button
              type="button"
              className="cms-btn cms-btn--primary"
              onClick={() => submit("published")}
              disabled={pending || tooLong !== null}
            >
              {live ? "Update live policy" : "Publish"}
            </button>
          </div>
        </div>
      </div>

      <Banners
        error={error}
        saved={status === "saved"}
        savedMessage={
          live
            ? "Saved. The policy is live on the site."
            : "Saved as a draft. It is not on the site until you publish it."
        }
        warning={tooLong}
      />
      {note && !error && (
        <div className="cms-banner cms-banner--ok" role="status">
          {note}
        </div>
      )}

      <div className="cms-card">
        <span className="cms-label">{policy ? "Replace with a newer file" : "Start from a file"}</span>
        <FilePicker accept=".md,.markdown,.txt,text/markdown" disabled={pending} onPick={upload}>
          <span>Choose a Markdown file</span>
          <span className="cms-mono">.md</span>
        </FilePicker>
        <p className="cms-help">
          The title, version, date and owner are picked up when the file lists them at the top. You
          can also paste or type the text below.
        </p>
      </div>

      <div className="cms-editor">
        <div className="cms-toolbar">
          <div className="cms-segments" role="tablist" aria-label="Policy text">
            {(["preview", "write"] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                className="cms-segment"
                aria-selected={view === option}
                onClick={() => setView(option)}
              >
                {option === "write" ? "Edit text" : "Preview"}
              </button>
            ))}
          </div>
          <span className="cms-toolbar-count">
            <CharCount value={draft.body.length} limit={LIMITS.body} />
          </span>
        </div>

        {parsed.warnings.length > 0 && (
          <div className="cms-banner cms-banner--error" style={{ margin: "16px 22px 0" }}>
            <strong>Check this before publishing</strong>
            <ul style={{ margin: "6px 0 0", paddingLeft: 18, listStyle: "disc" }}>
              {parsed.warnings.map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          </div>
        )}

        {view === "write" ? (
          <>
            <textarea
              className="cms-markdown"
              value={draft.body}
              onChange={(event) => set("body", event.target.value)}
              placeholder={"## Purpose\n\nWhat this policy is for.\n\n## Policy\n\n- The first rule\n- The second rule"}
              aria-label="Policy text, in Markdown"
              spellCheck
            />
            <p className="cms-help" style={{ padding: "0 22px 18px" }}>
              ## starts a section, ### a sub-heading, - a bullet point, 1. a numbered point, and
              &gt; a highlighted note. Put **two stars** around words to make them bold.
            </p>
          </>
        ) : (
          <div className="lg-p cms-policy-preview">
            {draft.body.trim() || draft.details.length > 0 ? (
              <PolicyArticle policy={{ ...parsed, details: draft.details }} />
            ) : (
              <p className="cms-help">Nothing to show yet. Upload a file or add some text.</p>
            )}
          </div>
        )}
      </div>

      <div className="cms-card">
        <div className="cms-grid-2">
          <label className="cms-field">
            <span className="cms-field-head">
              <span className="cms-label">Category</span>
            </span>
            <select
              className="cms-select"
              value={draft.category}
              onChange={(event) => set("category", event.target.value)}
            >
              <option value="" disabled>
                Choose one
              </option>
              {POLICY_CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </label>
          <TextField
            label="Short name"
            value={draft.name}
            limit={LIMITS.name}
            placeholder={nameFromTitle(draft.title) || "Access Control"}
            help="Used in the policies list."
            onChange={(value) => set("name", value)}
          />
          <TextField
            label="Version"
            value={draft.version}
            limit={LIMITS.version}
            placeholder="1.0"
            onChange={(value) => set("version", value)}
          />
          <TextField
            label="Updated"
            value={draft.updated}
            limit={LIMITS.updated}
            placeholder="22 June 2026"
            onChange={(value) => set("updated", value)}
          />
          <TextField
            label="Owner"
            value={draft.owner}
            limit={LIMITS.owner}
            placeholder="Director"
            onChange={(value) => set("owner", value)}
          />
          {!policy && (
            <AddressField
              prefix={policyHref("")}
              slug={{
                value: draft.slug,
                placeholder: slugify(draft.title) || "from-the-title",
                onChange: (value) => set("slug", value),
              }}
              help="Fixed once saved, so links to it keep working."
            />
          )}
        </div>
      </div>

      <div className="cms-card">
        <span className="cms-label">Document details</span>
        <p className="cms-help">
          Anything else worth listing at the foot of the page, such as who it applies to or when it
          is next reviewed.
        </p>
        {draft.details.map((detail, i) => (
          <div key={i} className="cms-detail-row">
            <input
              className="cms-input"
              value={detail.label}
              placeholder="Next review due"
              aria-label={`Detail ${i + 1} label`}
              onChange={(event) => setDetail(i, { label: event.target.value })}
            />
            <input
              className="cms-input"
              value={detail.value}
              placeholder="22 September 2026"
              aria-label={`Detail ${i + 1} value`}
              onChange={(event) => setDetail(i, { value: event.target.value })}
            />
            <button
              type="button"
              className="cms-btn cms-btn--danger"
              aria-label={`Remove ${detail.label || `detail ${i + 1}`}`}
              onClick={() => set("details", draft.details.filter((_, other) => other !== i))}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="cms-btn cms-btn--secondary cms-btn--add"
          onClick={() => set("details", [...draft.details, { label: "", value: "" }])}
        >
          Add a detail
        </button>
      </div>

      <div className="cms-card">
        <TextAreaField
          label="Search description"
          value={draft.description}
          limit={LIMITS.description}
          placeholder="One sentence on what the policy covers."
          help="Optional. Shown under the title in Google results."
          onChange={(value) => set("description", value)}
        />
      </div>

      {policy &&
        (pinned ? (
          <p className="cms-help">{PINNED_REASON}</p>
        ) : (
          <DeleteFooter
            help="Deleting removes the policy for good, and links to it stop working. To take it off the site but keep it, use Unpublish."
            label="Delete policy"
            confirming={confirmDelete}
            disabled={pending}
            onDelete={() => remove(() => deletePolicy(policy.id))}
          />
        ))}
    </div>
  );
}
