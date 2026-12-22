import { checkLimits, type FieldCheck } from "../../validation";
import { COOKIE_POLICY_SLUG, POLICY_CATEGORIES, nameFromTitle } from "../../../lib/legal/catalog";
import type { PolicyInput } from "./actions";

/**
 * The policy editor's limits, repeated in migration 0010 as the backstop. Apart
 * from `actions.ts` for the reason given in newsletter/limits.ts.
 */
export const LIMITS = {
  title: 120,
  name: 80,
  description: 160,
  version: 20,
  updated: 40,
  owner: 80,
  body: 100000,
} as const;

/** The short name as it will be stored: the one typed, or one made from the title. */
export function savedName(input: PolicyInput): string {
  return input.name.trim() || nameFromTitle(input.title);
}

function fields(input: PolicyInput): FieldCheck[] {
  return [
    { name: "title", value: input.title, limit: LIMITS.title, required: "Give the policy a title before saving." },
    { name: "short name", value: savedName(input), limit: LIMITS.name },
    { name: "version", value: input.version, limit: LIMITS.version },
    { name: "updated date", value: input.updated, limit: LIMITS.updated },
    { name: "owner", value: input.owner, limit: LIMITS.owner },
    { name: "policy text", value: input.body, limit: LIMITS.body },
    { name: "search description", value: input.description, limit: LIMITS.description },
  ];
}

/** Only the too-long problems, for greying Save out while typing. */
export function policyTooLong(input: PolicyInput): string | null {
  return checkLimits(fields(input));
}

/** Everything that must be true before a policy can be written. */
export function validatePolicy(input: PolicyInput): string | null {
  const problem = checkLimits(fields(input), { includeRequired: true });
  if (problem) return problem;

  if (!POLICY_CATEGORIES.some((category) => category.id === input.category))
    return "Choose which category the policy belongs to.";
  if (input.status === "published" && !input.body.trim())
    return "A published policy needs some text.";

  // Rows left completely blank are dropped when saving; half of one is a slip.
  const half = input.details.find(({ label, value }) => !label.trim() !== !value.trim());
  if (half) {
    return half.label.trim()
      ? `The document detail "${half.label.trim()}" has no value. Fill it in or remove it.`
      : `The document detail "${half.value.trim()}" has no label. Say what it is or remove it.`;
  }

  return null;
}

/** The cookie notice links to this one, so it has to stay on the site. */
export function isPinned(slug: string): boolean {
  return slug === COOKIE_POLICY_SLUG;
}

export const PINNED_REASON =
  "The cookie notice on every page links to this policy, so it cannot be unpublished or deleted. You can still edit it.";
