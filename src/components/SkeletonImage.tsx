"use client";

import React, { useState } from "react";

interface SkeletonImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  caption?: string;
}

export function SkeletonImage({
  src,
  alt,
  aspectClass = "aspect-[4/3]",
  className = "",
  imgClassName = "",
  priority = false,
  caption,
}: SkeletonImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure className={`skeleton-figure ${className}`}>
      <div className={`skeleton-frame ${aspectClass}${loaded ? " is-loaded" : ""}`}>
        {!loaded && <div className="skeleton-shimmer" aria-hidden="true" />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          onLoad={() => setLoaded(true)}
          className={`skeleton-img ${imgClassName}${loaded ? " is-visible" : ""}`}
        />
      </div>
      {caption && <figcaption className="media-caption">{caption}</figcaption>}
    </figure>
  );
}
