import { Fragment, type CSSProperties } from "react";

/**
 * Splits text into words that ink in one after another as the block scrolls
 * through the screen (see `.words` in site.css). The spaces stay as real text,
 * so it reads, selects and copies as an ordinary paragraph.
 */
export function Words({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  return (
    <span className="words" style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span style={{ "--i": i } as CSSProperties}>{word}</span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}

/** A headline whose words rise from behind a mask when it comes into view. */
export function RiseWords({ text }: { text: string }) {
  return text.split(" ").map((word, i, all) => (
    <Fragment key={i}>
      <span className="rise">
        <span style={{ "--i": i } as CSSProperties}>{word}</span>
      </span>
      {i < all.length - 1 && " "}
    </Fragment>
  ));
}
