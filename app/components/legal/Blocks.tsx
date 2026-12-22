import { Fragment } from "react";
import { plainText } from "../../lib/legal/markdown";
import type { Block, ListItem, Run } from "../../lib/legal/types";

/** Runs concatenate directly — the spacing is already baked into each run. */
export function Runs({ runs }: { runs: Run[] }) {
  return (
    <>
      {runs.map((run, i) => {
        if (run.t === "\n") return <br key={i} />;

        let words: React.ReactNode = run.t;
        if (run.i) words = <em>{words}</em>;
        if (run.b) words = <strong>{words}</strong>;
        if (!run.href) return <Fragment key={i}>{words}</Fragment>;

        // Another site opens beside this one; an email or a page here does not.
        const external = /^https?:/i.test(run.href);
        return (
          <a
            key={i}
            href={run.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {words}
          </a>
        );
      })}
    </>
  );
}

/** Keeps single-token cells such as a date from breaking at their hyphens. */
function noWrap(cell: Run[]) {
  const text = plainText(cell);
  return text.length <= 14 && !text.includes(" ") ? "lg-nowrap" : undefined;
}

/** Bulleted, or numbered from `start`, with anything nested beneath a point. */
function List({ items, start }: { items: ListItem[]; start?: number }) {
  const ListTag = start === undefined ? "ul" : "ol";
  return (
    <ListTag className="lg-list" start={start}>
      {items.map((item, i) => (
        <li key={i} className="lg-list-item">
          {start === undefined ? (
            <span className="lg-dot" aria-hidden="true" />
          ) : (
            <span className="lg-num" aria-hidden="true">
              {start + i}.
            </span>
          )}
          <div className="lg-list-words">
            <Runs runs={item.runs} />
            {item.blocks.length > 0 && (
              <div className="lg-list-nested">
                <Blocks blocks={item.blocks} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ListTag>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.t) {
          case "p":
            return (
              <p key={i} className="lg-para">
                <Runs runs={block.runs} />
              </p>
            );

          case "clause":
            return (
              <div key={i} className="lg-clause">
                <span className="lg-clause-num">{block.num}</span>
                <p className="lg-para">
                  <Runs runs={block.runs} />
                </p>
              </div>
            );

          case "h3":
            return (
              <h3 key={i} id={block.id} className="lg-h3">
                {block.text}
              </h3>
            );

          case "ul":
          case "dl":
            return <List key={i} items={block.items.map((runs) => ({ runs, blocks: [] }))} />;

          case "list":
            return <List key={i} items={block.items} start={block.start} />;

          case "callout":
            return (
              <div key={i} className="lg-callout">
                <span className="lg-eyebrow">Note</span>
                <Blocks blocks={block.blocks} />
              </div>
            );

          case "table":
            return (
              <div key={i} className="lg-table-scroll">
                <table className="lg-table">
                  <thead>
                    <tr>
                      {block.head.map((cell, c) => (
                        <th key={c} scope="col" className={noWrap(cell)}>
                          <Runs runs={cell} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c} className={noWrap(cell)}>
                            <Runs runs={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}
