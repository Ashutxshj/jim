"use client";

import React, { useState } from "react";
import { business, hours } from "@/data/jimsData";
import {
  CopySymbol,
  ExternalSymbol,
  InstagramSymbol,
  MapsPinSymbol,
} from "@/components/Symbols";

export function VisitPanel({ showMapToggle = false }: { showMapToggle?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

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
    <div className="visit-panel">
      <div className="visit-grid">
        <div className="visit-address-col">
          <p className="eyebrow">The Shop</p>
          <p className="visit-address">
            {business.addressLine1}
            <br />
            {business.addressLine2}
            <br />
            {business.country}
          </p>
          <p className="visit-copy">
            Look for the green shopfront on Albert Street in Stobswell. Walk-in counter trade only, with roughly four stools inside. Small batches often sell out before closing.
          </p>
          <div className="visit-buttons">
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-action btn-green"
            >
              <MapsPinSymbol size={17} />
              <span>Get Directions</span>
              <ExternalSymbol size={14} />
            </a>
            <button
              type="button"
              onClick={copyAddress}
              className="btn-action btn-outline"
            >
              <CopySymbol size={16} />
              <span>{copied ? "Address Copied" : "Copy Address"}</span>
            </button>
          </div>
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="visit-ig-link"
          >
            <InstagramSymbol size={17} />
            <span>Check live updates on {business.instagramHandle}</span>
            <ExternalSymbol size={13} />
          </a>
        </div>

        <div className="visit-hours-col">
          <div className="hours-head">
            <span className="eyebrow">Reported Opening Times</span>
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hours-badge hours-badge-link"
            >
              Confirm live
            </a>
          </div>
          <div className="hours-table">
            {hours.map((row) => (
              <div
                className={`hours-row${row.status === "conflicting" ? " is-conflict" : ""}`}
                key={row.day}
              >
                <span className="hours-day">{row.day}</span>
                <span className="hours-time">{row.time}</span>
                {row.note && <span className="hours-flag">{row.note}</span>}
              </div>
            ))}
          </div>
          <p className="hours-disclaimer">
            Third-party listings disagree on Friday closing (5pm vs 6pm), and older press cites Thursday to Saturday only. Always verify on Instagram before travelling.
          </p>
        </div>
      </div>

      {showMapToggle && (
        <div className="map-embed-box">
          {!mapLoaded ? (
            <div className="map-placeholder">
              <MapsPinSymbol size={24} />
              <p className="eyebrow">Privacy-Friendly Map</p>
              <h3>72 Albert Street, Dundee, DD4 6QH</h3>
              <p>
                Click below to load the interactive Google Maps view (external cookies only load after you choose to view the map).
              </p>
              <div className="map-placeholder-actions">
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className="btn-action btn-green"
                >
                  Load Interactive Map
                </button>
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-action btn-outline"
                >
                  <span>Open Google Maps</span>
                  <ExternalSymbol size={14} />
                </a>
              </div>
            </div>
          ) : (
            <iframe
              title="Map showing 72 Albert Street, Dundee, DD4 6QH"
              src="https://maps.google.com/maps?q=72%20Albert%20Street,%20Dundee,%20DD4%206QH&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>
      )}
    </div>
  );
}
