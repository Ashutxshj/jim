"use client";

import React, { useState } from "react";
import { business } from "@/data/jimsData";
import {
  CopySymbol,
  ExternalSymbol,
  InstagramSymbol,
  MapsPinSymbol,
} from "@/components/Symbols";

export function ContactActions() {
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(business.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="contact-actions-list">
      <a
        href={business.instagramUrl}
        target="_blank"
        rel="noreferrer"
        className="contact-row-card"
      >
        <span className="contact-icon-tile">
          <InstagramSymbol size={24} />
        </span>
        <span className="contact-row-copy">
          <small>Primary live channel</small>
          <strong>{business.instagramHandle}</strong>
        </span>
        <span className="contact-row-end">
          <ExternalSymbol size={17} />
        </span>
      </a>

      <a
        href={business.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="contact-row-card"
      >
        <span className="contact-icon-tile">
          <MapsPinSymbol size={24} />
        </span>
        <span className="contact-row-copy">
          <small>Directions</small>
          <strong>72 Albert Street, Dundee, DD4 6QH</strong>
        </span>
        <span className="contact-row-end">
          <ExternalSymbol size={17} />
        </span>
      </a>

      <button
        type="button"
        onClick={copyAddress}
        className="contact-row-card"
      >
        <span className="contact-icon-tile">
          <CopySymbol size={22} />
        </span>
        <span className="contact-row-copy">
          <small>Save for your map app</small>
          <strong>{copied ? "Address copied to clipboard" : "Copy street address"}</strong>
        </span>
        <span className="contact-row-end">
          <span className="contact-action-word">{copied ? "Done" : "Copy"}</span>
        </span>
      </button>

      <p className="no-channels-note">
        Jim&apos;s Delhi Club lists no public phone number, business email, reservation form, or third-party delivery apps (Deliveroo, Just Eat, or Uber Eats). Instagram is the best way to check live menus and hours.
      </p>
    </div>
  );
}
