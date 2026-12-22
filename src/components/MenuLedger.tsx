"use client";

import React, { useState } from "react";
import {
  business,
  drinksBoard,
  menuItems,
  type MenuCategory,
} from "@/data/jimsData";
import { SkeletonImage } from "@/components/SkeletonImage";
import { ExternalSymbol } from "@/components/Symbols";

const filters: { label: string; value: "all" | MenuCategory }[] = [
  { label: "All Items", value: "all" },
  { label: "Handhelds", value: "handhelds" },
  { label: "Curries", value: "curries" },
  { label: "Sweets & Drinks", value: "sweets-drinks" },
];

export function MenuLedger({ showImages = true }: { showImages?: boolean }) {
  const [active, setActive] = useState<(typeof filters)[number]["value"]>("all");
  const shown =
    active === "all" ? menuItems : menuItems.filter((item) => item.category === active);
  const showDrinksBoard = active === "all" || active === "sweets-drinks";

  return (
    <div className="menu-module">
      <div className="menu-disclosure">
        <span className="eyebrow">Important Menu Notice</span>
        <p>
          Menus rotate regularly. Prices shown on Menu Board items reflect the posted board on Instagram; tap any price or{" "}
          <a href={business.instagramUrl} target="_blank" rel="noreferrer" className="inline-board-link">
            Verify live price
          </a>{" "}
          to open the latest post before visiting.
        </p>
      </div>

      <div className="menu-filters" role="group" aria-label="Filter menu examples">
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
                <span
                  className={
                    item.tag === "Menu Board"
                      ? "tag-historical tag-board"
                      : "tag-historical"
                  }
                >
                  {item.tag}
                </span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <div className="menu-entry-meta">
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="price-link"
                >
                  <span>{item.priceNote}</span>
                  <ExternalSymbol size={13} />
                </a>
                {item.dietaryNote && <span>{item.dietaryNote}</span>}
              </div>
            </div>
          </article>
        ))}
      </div>

      {showDrinksBoard && (
        <div className="drinks-board">
          <div className="drinks-board-head">
            <div>
              <span className="eyebrow">Drinks from the Board</span>
              <h3>Cold Drinks &amp; Iced Lattes</h3>
            </div>
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="price-link"
            >
              <span>Verify live prices</span>
              <ExternalSymbol size={13} />
            </a>
          </div>
          <div className="drinks-board-list">
            {drinksBoard.map((drink) => (
              <a
                key={drink.id}
                href={business.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="drink-row"
              >
                <span className="drink-name">{drink.name}</span>
                <span className="drink-price">{drink.price}</span>
              </a>
            ))}
          </div>
        </div>
      )}

      <p className="menu-footnote">
        Ask the counter team directly about ingredients, spice levels and allergens.
      </p>
    </div>
  );
}
