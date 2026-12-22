import { documentFileName } from "../lib/printAs";

/**
 * "Discovery Brief - Igne - Lab Management System" — the saved PDF's name,
 * whether from the wizard's preview or the CMS's submission page.
 */
export function briefFileName(company?: string | null, projectName?: string | null): string {
  return documentFileName("Discovery Brief", company, projectName);
}
