import { Counter } from "@/components/motion/counter";
import { copy, parseStat } from "@/lib/content";

const STATS = [
  ["stat_1_value", "stat_1_label"],
  ["stat_3_value", "stat_3_label"],
  ["stat_4_value", "stat_4_label"],
] as const;

export function Stats() {
  return (
    <dl className="stats" data-in>
      {STATS.map(([valueKey, labelKey]) => {
        const { prefix, value, suffix } = parseStat(copy(valueKey));
        return (
          <div key={valueKey}>
            <dt>{copy(labelKey)}</dt>
            <dd className="tnum">
              <Counter value={value} prefix={prefix} suffix={suffix} />
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
