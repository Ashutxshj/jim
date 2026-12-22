"use client";

import React, { useState } from "react";
import { menuItems, type MenuCategory } from "@/data/jimsData";
import { SkeletonImage } from "@/components/SkeletonImage";

const filters: { label: string; value: "all" | MenuCategory }[] = [
  { label: "All Clues", value: "all" },
  { label: "Handhelds", value: "handhelds" },
  { label: "Curries", value: "curries" },
  { label: "Sides & Drinks", value: "sides-drinks" },
];

export function MenuLedger({ showImages = true }: { showImages?: boolean }) {
  const [active, setActive] = useState<(typeof filters)[number]["value"]>("all");
  const shown =
    active === "all" ? menuItems : menuItems.filter((item) => item.category === active);

  return (
    <div className="menu-module">
      <div className="menu-disclosure">
        <span className="eyebrow">Important Menu Notice</span>
        <p>
          Menus rotate regularly (often monthly). The items and rough price clues below are compiled from past Dundee press and listings as illustrative examples, not today&apos;s guaranteed board. Confirm live dishes and allergens on Instagram or at the counter.
        </p>
      </div>

      <div className="menu-filters" role="group" aria-label="Filter historical menu examples">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={active === filter.value ? "filter-tab is-active" : "filter-tab"}
            aria-pressed={active === filter.value}
            onClick={() => setActive(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="menu-ledger-grid" aria-live="polite">
        {shown.map((item, idx) => (
          <article className={`menu-entry${showImages ? " with-photo" : ""}`} key={item.id}>
            {showImages && (
              <div className="menu-entry-photo">
                <SkeletonImage
                  src={item.image}
                  alt={item.imageAlt}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            )}
            <div className="menu-entry-body">
              <div className="menu-entry-top">
                <span className="menu-num">{String(idx + 1).padStart(2, "0")}</span>
                <span className="tag-historical">Past Mention</span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <div className="menu-entry-meta">
                {item.priceNote && <span>{item.priceNote}</span>}
                {item.dietaryNote && <span>{item.dietaryNote}</span>}
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="menu-footnote">
        All dish photography is illustrative AI-generated imagery created for this concept site. Ask the counter team directly about ingredients, spice levels and allergens.
      </p>
    </div>
  );
}
