import { cache } from "react";
import { supabasePublic } from "../supabase/public";
import { isSupabaseConfigured } from "../supabase/config";
import { POLICY_CATEGORIES, byName } from "./catalog";
import { COMMITTED_POLICIES } from "./policies-content";
import { parsePolicyBody } from "./markdown";
import type { PolicyDoc, PolicyEntry, PolicyGroup, PolicyRecord } from "./types";

/**
 * The policies' data layer: everything the public pages know about policies
 * comes through here.
 *
 * They are read from the database. The copy committed in `policies-content.ts`
 * stands in only when there is no Supabase project, or when the project has no
 * `policies` table yet — so the site can be deployed before migration 0010 is
 * run without the policies disappearing in between.
 *
 * Any other failed read throws. Next then keeps serving the last good page,
 * which for a policy is right: an empty list, or a "not found", would say that
 * Simtec has withdrawn it.
 */

const COLUMNS = "slug,category,name,title,description,version,updated,owner,details,body";

type ListedPolicy = PolicyEntry & { category: string };

/** How Postgres, and the API in front of it, say that a table does not exist. */
const NO_TABLE = ["42P01", "PGRST205"];

type ReadResult<T> = { data: T; error: null } | { data: null; error: { code: string; message: string } };

/**
 * Runs a read, or returns null when the committed copy should be used instead.
 * The rows come wrapped, so that finding nothing is not mistaken for that: a
 * withdrawn policy must not reappear from the committed copy.
 */
async function read<T>(
  where: string,
  query: () => PromiseLike<ReadResult<T>>
): Promise<{ data: T } | null> {
  if (!isSupabaseConfigured) return null;

  const { data, error } = await query();
  if (!error) return { data };
  if (!NO_TABLE.includes(error.code)) throw new Error(`[policies] ${where}: ${error.message}`);

  console.warn("[policies] no policies table yet — showing the committed copy. Run migration 0010.");
  return null;
}

/** Every live policy, alphabetically. */
const listPolicies = cache(async (): Promise<ListedPolicy[]> => {
  const stored = await read<ListedPolicy[]>("list", () =>
    supabasePublic().from("policies").select("slug,name,category").eq("status", "published")
  );
  return [...(stored?.data ?? COMMITTED_POLICIES)].sort(byName);
});

/** The live policies under their headings; a category with none is left out. */
export async function getPolicyGroups(): Promise<PolicyGroup[]> {
  const policies = await listPolicies();
  return POLICY_CATEGORIES.map((category) => ({
    ...category,
    policies: policies
      .filter((policy) => policy.category === category.id)
      .map(({ slug, name }) => ({ slug, name })),
  })).filter((group) => group.policies.length > 0);
}

export async function getPolicySlugs(): Promise<string[]> {
  return (await listPolicies()).map((policy) => policy.slug);
}

export const getPolicy = cache(async (slug: string): Promise<PolicyDoc | undefined> => {
  const stored = await read<PolicyRecord | null>(slug, () =>
    supabasePublic()
      .from("policies")
      .select(COLUMNS)
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle()
  );
  const record = stored ? stored.data : COMMITTED_POLICIES.find((policy) => policy.slug === slug);
  if (!record) return undefined;

  const { lede, sections } = parsePolicyBody(record.body);
  return { ...record, lede, sections };
});

/** The "Other policies" card: the same category first, then the rest. */
export async function getSiblings(
  slug: string,
  limit = 4
): Promise<{ siblings: PolicyEntry[]; total: number }> {
  const policies = await listPolicies();
  const category = policies.find((policy) => policy.slug === slug)?.category;
  const others = policies.filter((policy) => policy.slug !== slug);
  const siblings = [
    ...others.filter((policy) => policy.category === category),
    ...others.filter((policy) => policy.category !== category),
  ].slice(0, limit);
  return { siblings, total: policies.length };
}
