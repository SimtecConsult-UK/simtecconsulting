"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireEditor } from "../../../lib/auth";
import { createClient } from "../../../lib/supabase/server";
import { slugify } from "../../../lib/slug";
import { ROUTES } from "../../../lib/sections";
import { PINNED_REASON, isPinned, savedName, validatePolicy } from "./limits";
import type { SaveState } from "../../validation";
import type { PolicyRecord } from "../../../lib/legal/types";

/**
 * Writes for the policies. As in the newsletter, every one starts with
 * `requireEditor()`, because a Server Action is an endpoint anyone can call.
 */

export type PolicyInput = PolicyRecord & {
  /** null when creating one. */
  id: string | null;
  status: "draft" | "published";
};

/**
 * Every policy page lists others beside it, so a change to a live one can touch
 * them all. A draft that was never live touches none.
 */
function refreshPages(...statuses: (PolicyInput["status"] | undefined)[]) {
  revalidatePath("/admin/policies");
  if (!statuses.includes("published")) return;

  revalidatePath(ROUTES.policies);
  revalidatePath(`${ROUTES.policies}/[slug]`, "page");
  revalidatePath("/sitemap.xml");
}

export async function savePolicy(input: PolicyInput): Promise<SaveState> {
  await requireEditor();

  const problem = validatePolicy(input);
  if (problem) return { error: problem };

  const supabase = await createClient();
  const row = {
    category: input.category,
    name: savedName(input),
    title: input.title.trim(),
    description: input.description.trim(),
    version: input.version.trim(),
    updated: input.updated.trim(),
    owner: input.owner.trim(),
    details: input.details
      .map(({ label, value }) => ({ label: label.trim(), value: value.trim() }))
      .filter(({ label, value }) => label && value),
    body: input.body,
    status: input.status,
  };

  if (input.id) {
    // The stored address, not the one sent: it is what decides whether this
    // policy may come off the site.
    const { data: existing, error: lookup } = await supabase
      .from("policies")
      .select("slug,status")
      .eq("id", input.id)
      .maybeSingle();
    if (lookup) return { error: `Could not save: ${lookup.message}` };
    if (!existing) return { error: "This policy could not be found. It may have been deleted." };
    if (row.status === "draft" && isPinned(existing.slug)) return { error: PINNED_REASON };

    const { error } = await supabase.from("policies").update(row).eq("id", input.id);
    if (error) return { error: `Could not save: ${error.message}` };

    refreshPages(existing.status, row.status);
    return { error: null };
  }

  const slug = slugify(input.slug || input.title);
  if (!slug) {
    return { error: "That title does not make a usable web address. Add some letters or numbers." };
  }

  const { data, error } = await supabase
    .from("policies")
    .insert({ ...row, slug })
    .select("id")
    .maybeSingle();

  if (error) {
    // 23505 is Postgres' unique-violation code; here it can only be the slug.
    if (error.code === "23505") {
      return {
        error: `Another policy already uses the web address "${slug}". To update that policy, open it and upload the new file there.`,
      };
    }
    return { error: `Could not save: ${error.message}` };
  }

  refreshPages(row.status);
  // Its own URL, so a refresh does not create a second copy.
  if (data?.id) redirect(`/admin/policies/${data.id}`);
  return { error: null };
}

export async function deletePolicy(id: string): Promise<SaveState> {
  await requireEditor();

  const supabase = await createClient();
  // Without knowing which policy this is, it cannot be said to be safe to delete.
  const { data: existing, error: lookup } = await supabase
    .from("policies")
    .select("slug,status")
    .eq("id", id)
    .maybeSingle();
  if (lookup) return { error: `Could not delete, so nothing has changed: ${lookup.message}` };
  if (!existing) return { error: "This policy could not be found. It may already have been deleted." };
  if (isPinned(existing.slug)) return { error: PINNED_REASON };

  const { error } = await supabase.from("policies").delete().eq("id", id);
  if (error) return { error: `Could not delete: ${error.message}` };

  refreshPages(existing.status);
  redirect("/admin/policies");
}
