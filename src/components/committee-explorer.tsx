"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ExpandableList } from "@/components/expandable-list";
import type { CoreTeamCommittee } from "@/lib/types";

/**
 * Every committee in a list beside its details, which stay on screen while
 * the list scrolls. On narrow screens the list becomes one swipeable row.
 */
export function CommitteeExplorer({ committees }: { committees: CoreTeamCommittee[] }) {
  const [selectedAbbr, setSelectedAbbr] = useState(committees[0]?.abbr);
  const selected = committees.find((c) => c.abbr === selectedAbbr) ?? committees[0];

  if (!selected) return null;

  return (
    <div className="committees">
      <div role="tablist" aria-label="Core Team committees" className="committee-list">
        {committees.map((c) => {
          const isSelected = c.abbr === selected.abbr;
          return (
            <button
              key={c.abbr}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedAbbr(c.abbr)}
            >
              <span>{c.name}</span>
              <Badge tone={isSelected ? "onNavy" : "neutral"}>{c.abbr}</Badge>
            </button>
          );
        })}
      </div>

      <div key={selected.abbr} role="tabpanel" className="committee">
        <div>
          <Badge tone="navy">{selected.abbr}</Badge>
          <h3 className="display">{selected.name}</h3>
        </div>
        {selected.description && <p className="committee-intro">{selected.description}</p>}
        <div className="committee-facts">
          <Fact label="Responsibilities" items={selected.responsibilities} cap={selected.listCap} />
          <Fact label="Common deliverables" items={selected.deliverables} cap={selected.listCap} />
          <Fact label="Relevant qualities" items={selected.qualities} cap={selected.listCap} />
        </div>
      </div>
    </div>
  );
}

function Fact({ label, items, cap }: { label: string; items: string[]; cap?: number }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-accent-ink">{label}</p>
      <ExpandableList items={items} cap={cap ?? 4} />
    </div>
  );
}
