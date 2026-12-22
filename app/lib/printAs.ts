// Every "Download PDF" on the site: the page is saved through the browser's own
// print-to-PDF, laid out by that page's print styles. Browsers name the saved
// file after the page title, so it is swapped for the document's name while the
// print dialog is open and put back afterwards.

/** Long enough for any real document, short enough for every OS. */
const MAX_FILE_NAME = 120;

/** Joins the parts that have something in them: "Discovery Brief - Igne". */
export function documentFileName(...parts: (string | null | undefined)[]): string {
  return parts
    .map((part) =>
      (part ?? "")
        // Control characters, and the ones operating systems refuse in a file name.
        .replace(/[\u0000-\u001f\u007f\\/:*?"<>|]/g, "")
        .replace(/\s+/g, " ")
        .trim()
    )
    .filter(Boolean)
    .join(" - ")
    .slice(0, MAX_FILE_NAME)
    .trim();
}

/**
 * The page's own title while a print is in progress, or null when none
 * is. Kept here rather than per click so a second click before the first
 * print finishes (some browsers do not block on print) cannot record the
 * document's name as the "original" and leave it on the tab.
 */
let originalTitle: string | null = null;

function restoreTitle() {
  if (originalTitle !== null) document.title = originalTitle;
  originalTitle = null;
}

export function printAs(fileName: string) {
  if (originalTitle === null) {
    originalTitle = document.title;
    window.addEventListener("afterprint", restoreTitle, { once: true });
  }
  document.title = fileName;
  window.print();
}
