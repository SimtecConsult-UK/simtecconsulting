import { createClient } from "../../../lib/supabase/server";
import { byName } from "../../../lib/legal/catalog";
import { isSupabaseConfigured } from "../../../lib/supabase/config";
import type { PolicyInput } from "./actions";

/** Reads for the editor, which unlike the public site must see drafts too. */

export type PolicyListItem = Pick<
  PolicyInput,
  "slug" | "category" | "name" | "version" | "updated" | "status"
> & { id: string };

/** Null when the list could not be read, which is not the same as having none. */
export async function listPolicies(): Promise<PolicyListItem[] | null> {
  if (!isSupabaseConfigured) return [];

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("policies")
    .select("id,slug,category,name,version,updated,status");

  if (error) {
    console.error(`[cms] list policies: ${error.message}`);
    return null;
  }
  return (data as PolicyListItem[]).sort(byName);
}

export async function getPolicyForEdit(id: string): Promise<(PolicyInput & { id: string }) | null> {
  if (!isSupabaseConfigured) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("policies")
    .select("id,slug,category,name,title,description,version,updated,owner,details,body,status")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error(`[cms] load policy ${id}: ${error.message}`);
    return null;
  }
  return data as (PolicyInput & { id: string }) | null;
}
