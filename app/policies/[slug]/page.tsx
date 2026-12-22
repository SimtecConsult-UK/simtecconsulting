import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "../../components/Nav";
import { Footer } from "../../components/Footer";
import { DownloadPolicy } from "../../components/legal/DownloadPolicy";
import { PolicyArticle } from "../../components/legal/PolicyArticle";
import { ContentsNav } from "../../components/contents/ContentsNav";
import { ibmPlexSans } from "../../lib/fonts";
import {
  getPolicy,
  getPolicySlugs,
  getSiblings,
} from "../../lib/legal/policies";
import { ROUTES, policyHref } from "../../lib/sections";
import "../../components/legal/legal.css";

export async function generateStaticParams() {
  return (await getPolicySlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/policies/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const policy = await getPolicy(slug);
  if (!policy) return {};
  return {
    title: `${policy.title} — Simtec`,
    description: policy.description || undefined,
  };
}

export default async function PolicyPage(props: PageProps<"/policies/[slug]">) {
  const { slug } = await props.params;
  const [policy, { siblings, total }] = await Promise.all([getPolicy(slug), getSiblings(slug)]);
  if (!policy) notFound();

  return (
    <>
      <Nav solid />

      <main className={`${ibmPlexSans.variable} lg-root lg-p`}>
        <div className="lg-band">
          <div className="lg-band-inner">
            {/* Only on the saved PDF, where there is no site header above it. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/simtec-black.svg" alt="" className="lg-print-logo" />

            <div className="lg-crumbs">
              <Link href={ROUTES.home}>Home</Link>
              <span aria-hidden="true">/</span>
              <Link href={ROUTES.policies}>Policies</Link>
              <span aria-hidden="true">/</span>
              <span className="lg-crumb-current">{policy.name}</span>
            </div>

            <div className="lg-p-title-row">
              <h1 className="lg-p-title">{policy.title}</h1>
              <DownloadPolicy title={policy.title} />
            </div>

            <div className="lg-chips">
              {policy.version && (
                <span className="lg-chip is-primary">v{policy.version}</span>
              )}
              {policy.updated && (
                <span className="lg-chip">Updated {policy.updated}</span>
              )}
              {policy.owner && (
                <span className="lg-chip">Owner: {policy.owner}</span>
              )}
            </div>

            <div className="lg-band-spacer" />
          </div>
        </div>

        <div className="lg-p-content">
          <div className="lg-p-grid">
            <PolicyArticle policy={policy} />

            <aside className="lg-p-side">
              <div className="lg-p-sidecard lg-p-contents">
                <ContentsNav
                  listClassName="lg-p-side-list"
                  linkClassName="lg-p-side-link"
                  labelClassName="lg-eyebrow"
                  label="Contents"
                  items={policy.sections.map((section) => ({
                    id: section.id,
                    label: section.heading,
                  }))}
                />
              </div>

              <div className="lg-p-sidecard lg-p-other">
                <span className="lg-eyebrow">Other policies</span>
                <nav className="lg-p-other-list" aria-label="Other policies">
                  {siblings.map((sibling) => (
                    <Link
                      key={sibling.slug}
                      href={policyHref(sibling.slug)}
                      className="lg-p-other-link"
                    >
                      {sibling.name}
                    </Link>
                  ))}
                  <Link href={ROUTES.policies} className="lg-p-other-all">
                    View all {total} →
                  </Link>
                </nav>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
