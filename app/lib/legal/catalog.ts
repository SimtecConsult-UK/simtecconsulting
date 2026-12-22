// The four groups on /policies. Their names come from the design handover; which
// policies sit in each is chosen in the CMS.
import type { PolicyCategory, PolicyEntry } from "./types";

/** The ids are also checked by the database — see migration 0010. */
export const POLICY_CATEGORIES: PolicyCategory[] = [
  {
    id: "security-it",
    label: "Security & IT",
    subtitle: "Governance of systems, devices, and access",
  },
  {
    id: "data-protection",
    label: "Data protection",
    subtitle: "How client and personal data is handled",
  },
  {
    id: "people-workplace",
    label: "People & workplace",
    subtitle: "Standards for how we work together",
  },
  {
    id: "ethics-responsibility",
    label: "Ethics & responsibility",
    subtitle: "Conduct, transparency, and environmental commitments",
  },
];

/**
 * The policy the cookie notice links to on every page of the site. The CMS will
 * not unpublish or delete it, because that would leave the notice pointing at
 * nothing.
 */
export const COOKIE_POLICY_SLUG = "data-protection-and-retention-policy";

/** The name used in lists when none is given: "Access Control Policy" → "Access Control". */
export function nameFromTitle(title: string): string {
  return title.trim().replace(/\s+policy$/i, "");
}

/** The order policies are listed in, on the site and in the CMS alike. */
export function byName(a: Pick<PolicyEntry, "name">, b: Pick<PolicyEntry, "name">): number {
  return a.name.localeCompare(b.name, "en-GB");
}
