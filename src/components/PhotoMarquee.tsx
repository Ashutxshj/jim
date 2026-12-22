"use client";

import React, { useState } from "react";
import { heroMarqueeImages } from "@/data/jimsData";

export function PhotoMarquee({
  variant = "hero",
}: {
  variant?: "hero" | "strip";
}) {
  const items = [...heroMarqueeImages, ...heroMarqueeImages];
  const [loadedMap, setLoadedMap] = useState<Record<number, boolean>>({});

  return (
    <div
      className={variant === "hero" ? "hero-marquee" : "strip-marquee"}
      aria-label="Illustrative street-food photo reel"
    >
      <div className="marquee-track">
        {items.map((item, idx) => (
          <div className="marquee-slide" key={`${item.src}-${idx}`}>
            {!loadedMap[idx] && <div className="skeleton-shimmer" aria-hidden="true" />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={idx < heroMarqueeImages.length ? item.alt : ""}
              aria-hidden={idx >= heroMarqueeImages.length}
              loading={idx < 4 ? "eager" : "lazy"}
              onLoad={() =>
                setLoadedMap((prev) => ({ ...prev, [idx]: true }))
              }
              className={loadedMap[idx] ? "is-visible" : ""}
            />
            {variant === "strip" && (
              <span className="marquee-label">{item.label}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
