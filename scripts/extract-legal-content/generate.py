"""Emit the typed content modules consumed by app/terms."""
import json, sys

OUT = "/Users/cataliniovu/Documents/simtec/.claude/worktrees/hot-deal-marking-f7c187/app/lib/legal"

def ts(value, indent=0):
    """Serialise to TypeScript-compatible literal JSON."""
    return json.dumps(value, ensure_ascii=False)


def flatten_runs(runs):
    """The docx pipeline already carries exact spacing, so runs just join up."""
    out = []
    for r in runs:
        d = {"t": r["t"]}
        if r.get("b"):
            d["b"] = True
        if r.get("href"):
            d["href"] = r["href"]
        out.append(d)
    return out


def conv_blocks(blocks):
    out = []
    for b in blocks:
        if b["t"] == "p":
            out.append({"t": "p", "runs": flatten_runs(b["runs"])})
        elif b["t"] == "clause":
            out.append({"t": "clause", "num": b["num"],
                        "runs": flatten_runs(b["runs"])})
        elif b["t"] in ("ul", "dl"):
            out.append({"t": b["t"], "items": [flatten_runs(i) for i in b["items"]]})
        elif b["t"] == "table":
            # The site takes a cell as runs; neither document has a table today.
            cells = lambda row: [[{"t": c}] for c in row]
            out.append({"t": "table", "head": cells(b["head"]),
                        "rows": [cells(r) for r in b["rows"]]})
    return out


def build_terms():
    raw = json.load(open(sys.argv[1]))
    out = {}
    for key, updated in (("saas", "25 February 2025"), ("project", "28 August 2026")):
        d = raw[key]
        sections = []
        for s in d["sections"]:
            heading = " ".join(r["t"] for r in s["heading"])
            sections.append({"id": f"clause-{s['n']}", "n": s["n"], "heading": heading,
                             "blocks": conv_blocks(s["blocks"])})
        out[key] = {"title": d["title"], "updated": updated,
                    "lede": conv_blocks(d["lede"]), "sections": sections}
    return out


HEADER = "// Generated from the source documents by scripts/extract-legal-content.\n" \
         "// Do not edit by hand: the text is reproduced verbatim from {src}.\n"


def main():
    terms = build_terms()

    with open(f"{OUT}/terms-content.ts", "w") as f:
        f.write(HEADER.format(src="the .docx files in Terms/"))
        f.write('import type { TermsDoc } from "./types";\n\n')
        for key, name in (("saas", "GENERAL_TERMS"), ("project", "GENERAL_TERMS_PROJECT")):
            f.write(f"export const {name}: TermsDoc = {ts(terms[key])};\n\n")

    print(f"{len(terms)} terms documents", file=sys.stderr)


main()
