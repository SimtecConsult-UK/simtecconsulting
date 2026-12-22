import Link from "next/link";
import { Chevron } from "../../icons";
import { POLICY_CATEGORIES } from "../../../lib/legal/catalog";
import { policyHref } from "../../../lib/sections";
import { listPolicies } from "./data";

export default async function PoliciesListPage() {
  const policies = await listPolicies();

  return (
    <div className="cms-page">
      <div className="cms-page-head">
        <div>
          <h1 className="cms-h">Policies</h1>
          <p>Open a policy to edit it or upload a newer file. Each category is listed alphabetically.</p>
        </div>
        <Link href="/admin/policies/new" className="cms-btn cms-btn--primary">
          New policy
        </Link>
      </div>

      {policies === null && (
        <div className="cms-banner cms-banner--error" role="alert">
          The policies could not be loaded. If this section is new, the database still needs its
          update: run <code>supabase/migrations/0010_policies.sql</code>. The live site is not
          affected.
        </div>
      )}

      {policies?.length === 0 && (
        <div className="cms-empty">Nothing here yet. Add your first policy.</div>
      )}

      {POLICY_CATEGORIES.map((category) => {
        const rows = policies?.filter((policy) => policy.category === category.id) ?? [];
        if (rows.length === 0) return null;

        return (
          <section key={category.id} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h2 className="cms-label">{category.label}</h2>
            <div className="cms-rows">
              {rows.map((policy) => (
                <Link
                  key={policy.id}
                  href={`/admin/policies/${policy.id}`}
                  className="cms-row"
                  style={{ gridTemplateColumns: "1fr auto" }}
                >
                  <span className="cms-row-body">
                    <span style={{ display: "flex", alignItems: "center", gap: 11, flexWrap: "wrap" }}>
                      <span className="cms-row-title">{policy.name}</span>
                      <span className={`cms-chip${policy.status === "published" ? " cms-chip--live" : ""}`}>
                        {policy.status === "published" ? "Live" : "Draft"}
                      </span>
                    </span>
                    <span className="cms-row-meta">
                      {[
                        policy.version && `v${policy.version}`,
                        policy.updated && `Updated ${policy.updated}`,
                        policyHref(policy.slug),
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                  <Chevron />
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
