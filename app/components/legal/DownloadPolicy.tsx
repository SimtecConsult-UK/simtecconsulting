"use client";

import { documentFileName, printAs } from "../../lib/printAs";
import { DownloadIcon } from "./icons";

/**
 * "Download PDF" on a policy. The PDF is made from the page itself, so it can
 * never say something different from the policy on the site.
 */
export function DownloadPolicy({ title }: { title: string }) {
  return (
    <button
      type="button"
      className="lg-download-btn"
      title="Opens your browser’s print window. Choose “Save as PDF” as the destination."
      onClick={() => printAs(documentFileName("Simtec Consult", title))}
    >
      <DownloadIcon />
      Download PDF
    </button>
  );
}
