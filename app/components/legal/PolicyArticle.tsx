import { Fragment } from "react";
import { Blocks } from "./Blocks";
import type { PolicyDoc } from "../../lib/legal/types";

/** The section that closes several policies with an approval and signature. */
const SIGN_OFF_HEADING = "APPROVAL";

/**
 * The policy document itself. Drawn by the public page and by the CMS's
 * preview, so what an editor checks is what a visitor gets.
 */
export function PolicyArticle({
  policy,
}: {
  policy: Pick<PolicyDoc, "lede" | "sections" | "details">;
}) {
  const { lede, details } = policy;
  const last = policy.sections.at(-1);
  const signOff = last?.heading.toUpperCase() === SIGN_OFF_HEADING ? last : undefined;
  const sections = signOff ? policy.sections.slice(0, -1) : policy.sections;

  return (
    <article className="lg-p-card">
      {lede.length > 0 && (
        <div className="lg-p-lede">
          <Blocks blocks={lede} />
        </div>
      )}

      {sections.map((section) => (
        <section key={section.id} id={section.id} className="lg-p-section">
          <h2 className="lg-p-h2">{section.heading}</h2>
          <Blocks blocks={section.blocks} />
        </section>
      ))}

      {signOff && (
        <div id={signOff.id} className="lg-p-foot">
          <span className="lg-eyebrow">{signOff.heading}</span>
          <Blocks blocks={signOff.blocks} />
        </div>
      )}

      {details.length > 0 && (
        <div className="lg-p-foot">
          <span className="lg-eyebrow">Document details</span>
          <dl className="lg-details">
            {details.map((field) => (
              <Fragment key={field.label}>
                <dt>{field.label}</dt>
                <dd>{field.value}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
      )}
    </article>
  );
}
