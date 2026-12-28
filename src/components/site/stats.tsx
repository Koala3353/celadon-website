import type { CSSProperties } from "react";
import { Counter } from "@/components/motion/counter";
import { Photo } from "@/components/site/photo";
import { copy, parseStat } from "@/lib/content";
import { photo } from "@/lib/photos";

const STATS = [
  ["stat_1_value", "stat_1_label", "/ayi/hr.png"],
  ["stat_3_value", "stat_3_label", "/ayi/commpub.png"],
  ["stat_4_value", "stat_4_label", "/ayi/cul.png"],
] as const;

/** Three numbers, each with an Ayi that pops up from the card's edge. */
export function Stats() {
  return (
    <dl className="stats">
      {STATS.map(([valueKey, labelKey, ayi], i) => {
        const { prefix, value, suffix } = parseStat(copy(valueKey));
        return (
          <div key={valueKey} data-in style={{ "--i": i } as CSSProperties}>
            <dt>{copy(labelKey)}</dt>
            <dd className="tnum">
              <Counter value={value} prefix={prefix} suffix={suffix} />
              <Photo photo={photo(ayi)} alt="" sizes="160px" />
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
