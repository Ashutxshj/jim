"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { business, hours } from "@/data/jimsData";
import { HeritageCrest, PlaqueWordmark, TileDivider } from "@/components/BrandMarks";
import {
  ClockSymbol,
  CloseSymbol,
  CopySymbol,
  CutlerySymbol,
  ExternalSymbol,
  InstagramSymbol,
  MapsPinSymbol,
} from "@/components/Symbols";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/visit", label: "Visit" },
  { href: "/contact", label: "Contact" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
    setModalOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalOpen || drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen, drawerOpen]);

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
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      {/* Slim honest concept notice bar */}
      <div className="concept-strip">
        Concept project for Logout Spells · Not the official Jim&apos;s Delhi Club website
      </div>

      {/* Sticky Storefront-Green Navbar (Burma Burma-inspired rhythm, original JDC identity) */}
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="header-brand" aria-label="Jim's Delhi Club home">
            <PlaqueWordmark light compact />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={active ? "nav-link is-active" : "nav-link"}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="walkin-pill"
              onClick={() => setModalOpen(true)}
            >
              <CutlerySymbol size={16} />
              <span className="pill-label-desktop">Walk-In Info</span>
              <span className="pill-label-mobile">Visit</span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav"
              aria-label={drawerOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              {drawerOpen ? (
                <CloseSymbol size={20} />
              ) : (
                <>
                  <span className="bar" />
                  <span className="bar" />
                  <span className="bar" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <div
        id="mobile-nav"
        className={`mobile-drawer${drawerOpen ? " is-open" : ""}`}
        aria-hidden={!drawerOpen}
      >
        <nav aria-label="Mobile navigation" className="mobile-drawer-links">
          <Link href="/" className={pathname === "/" ? "is-active" : ""}>
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? "is-active" : ""}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mobile-drawer-sub">
          <p className="mobile-drawer-meta">{business.addressLine1}, {business.addressLine2}</p>
          <div className="mobile-social-row">
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn light"
              aria-label="Follow @jims_delhi_club on Instagram"
            >
              <InstagramSymbol size={20} />
            </a>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="social-icon-btn light"
              aria-label="Open Google Maps directions"
            >
              <MapsPinSymbol size={20} />
            </a>
            <button
              type="button"
              onClick={copyAddress}
              className="social-icon-btn light"
              aria-label="Copy street address"
            >
              <CopySymbol size={18} />
            </button>
          </div>
          {copied && <p className="copy-feedback-light">Address copied.</p>}
        </div>

        <button
          type="button"
          className="walkin-pill mobile-drawer-cta"
          onClick={() => {
            setDrawerOpen(false);
            setModalOpen(true);
          }}
        >
          <CutlerySymbol size={17} />
          <span>Walk-In Info &amp; Hours</span>
        </button>
      </div>

      {/* Main Content */}
      <main id="main-content" className="site-main">
        {children}
      </main>

      {/* Rich 4-Column Heritage Footer (Anjappar-inspired layout + Burma Burma motif framing) */}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand-col">
            <div className="footer-crest-row">
              <HeritageCrest size={78} />
              <div>
                <PlaqueWordmark light compact />
                <p className="footer-story-note">
                  An independent Indian-inspired street-food micro-deli in Stobswell, Dundee, built around rotating boards and direct counter hospitality.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-rule" />

        <div className="footer-grid">
          <div className="footer-col">
            <h2>Address</h2>
            <p>
              {business.addressLine1}
              <br />
              {business.addressLine2}
              <br />
              {business.country}
            </p>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-inline-link"
            >
              <MapsPinSymbol size={15} />
              <span>Open in Google Maps</span>
              <ExternalSymbol size={13} />
            </a>
          </div>

          <div className="footer-col">
            <h2>Reported Hours</h2>
            <p>
              Wed &amp; Thu: 4pm to 8pm
              <br />
              Fri: 12pm to 5pm / 6pm*
              <br />
              Sat: 12pm to 4pm
              <br />
              Sun to Tue: Closed
            </p>
            <p className="footer-tiny">
              *Directories conflict on Friday closing. Confirm live on Instagram.
            </p>
          </div>

          <div className="footer-col">
            <h2>Explore</h2>
            <nav aria-label="Footer navigation" className="footer-links">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/menu">Menu Clues</Link>
              <Link href="/visit">Visit Us</Link>
              <Link href="/contact">Contact &amp; Action</Link>
            </nav>
          </div>

          <div className="footer-col">
            <h2>Follow &amp; Connect</h2>
            <p className="footer-follow-copy">
              No phone, email, or delivery apps publicly listed. Live board updates are posted on Instagram.
            </p>
            <div className="footer-social-icons">
              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn footer-icon"
                aria-label="Instagram @jims_delhi_club"
                title="Instagram (@jims_delhi_club)"
              >
                <InstagramSymbol size={20} />
              </a>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn footer-icon"
                aria-label="Google Maps Directions"
                title="Google Maps Directions"
              >
                <MapsPinSymbol size={20} />
              </a>
              <button
                type="button"
                onClick={copyAddress}
                className="social-icon-btn footer-icon"
                aria-label="Copy address"
                title="Copy street address"
              >
                <CopySymbol size={18} />
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="social-icon-btn footer-icon"
                aria-label="View reported hours"
                title="View walk-in info and hours"
              >
                <ClockSymbol size={18} />
              </button>
            </div>
            {copied && <p className="copy-feedback-light">Address copied.</p>}
          </div>
        </div>

        <TileDivider variant="green" />

        <div className="footer-bottom">
          <div className="footer-bottom-meta">
            <span>
              Unofficial concept study for Logout Spells. Food photography &amp; counter visual are AI-generated illustrative imagery, not photos of Jim&apos;s Delhi Club.
            </span>
          </div>
          <div className="footer-legal-links">
            <Link href="/terms">Terms of Service</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <a href={business.instagramUrl} target="_blank" rel="noreferrer">
              {business.instagramHandle}
            </a>
          </div>
        </div>
      </footer>

      {/* Honest Walk-In Info Modal (Counterpart to Burma Burma's "Book Table" sheet) */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="walkin-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="walkin-modal">
            <button
              type="button"
              className="modal-close"
              aria-label="Close walk-in info dialog"
              onClick={() => setModalOpen(false)}
            >
              <CloseSymbol size={20} />
            </button>

            <div className="modal-header">
              <HeritageCrest size={72} />
              <p className="eyebrow">No bookings required</p>
              <h2 id="walkin-modal-title">Walk-Ins Only at Albert Street</h2>
              <p className="modal-lead">
                Jim&apos;s Delhi Club does not take table reservations or third-party delivery app orders. Turn up early, grab a takeaway bag or one of roughly four counter seats, and check Instagram for live sell-outs.
              </p>
            </div>

            <div className="modal-hours">
              {hours
                .filter((row) => row.time !== "Closed")
                .map((row) => (
                  <div className="modal-hours-row" key={row.day}>
                    <span>{row.day}</span>
                    <strong>
                      {row.time}
                      {row.status === "conflicting" ? " *" : ""}
                    </strong>
                  </div>
                ))}
              <p className="modal-hours-note">
                *Reported times from third-party listings. Friday closing conflicts (5pm vs 6pm). Closed Sun to Tue.
              </p>
            </div>

            <div className="modal-actions">
              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-action btn-orange"
              >
                <InstagramSymbol size={18} />
                <span>Check @jims_delhi_club</span>
                <ExternalSymbol size={14} />
              </a>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-action btn-green"
              >
                <MapsPinSymbol size={18} />
                <span>Get Directions</span>
              </a>
              <button
                type="button"
                onClick={copyAddress}
                className="btn-action btn-outline"
              >
                <CopySymbol size={17} />
                <span>{copied ? "Address Copied" : "Copy 72 Albert St"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
