# Legal content extraction

One-off pipeline that turned the two General Terms documents into
`app/lib/legal/terms-content.ts`. Kept so the pages can be regenerated when a
document is reissued, rather than hand-edited.

The policies used to come through here too. They are now edited at
`/admin/policies`, so only the Terms remain.

The source documents are **not** in this repo. They live alongside it in the
Simtec project folder, in `Terms/*.docx`.

## Running it

Point `OUT` in `generate.py` at this checkout's `app/lib/legal`, then:

```bash
python3 parse_terms.py terms.json
python3 generate.py terms.json   # writes app/lib/legal/terms-content.ts
```

## Verifying it

This compares the extracted output against the source text, character by
character, and must be run after any change to the parser. Text is never
rewritten — lines are only re-joined into the paragraphs, list items and table
cells they were laid out as.

```bash
python3 verify_terms.py terms.json
```

The only acceptable difference is the one hand-typed clause number in the
project Terms (`1.3`), which moves into the clause-number field where Word would
have generated it.
Anything else means content was lost or altered.
