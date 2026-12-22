"use client";

import { useEffect, useState } from "react";
import { address, hours, instagramUrl, mapsUrl, menuItems, type MenuCategory } from "@/data/jimsData";

const filters: { label: string; value: "all" | MenuCategory }[] = [
  { label: "All", value: "all" },
  { label: "Handhelds", value: "handhelds" },
  { label: "Curries", value: "curries" },
  { label: "Sides & drinks", value: "sides-drinks" },
];

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const close = () => setOpen(false);
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="concept-strip">A concept project for Logout Spells · Not the official Jim&apos;s Delhi Club website</div>
    <header className="site-header">
      <a href="#home" className="wordmark" aria-label="Jim's Delhi Club home">JIM&apos;S <span>DELHI CLUB</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#about">About</a><a href="#menu">Menu</a><a href="#visit">Visit</a><a href="#contact">Contact</a>
      </nav>
      <a className="header-cta" href={instagramUrl} target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
        <span></span><span></span>
      </button>
    </header>
    <div id="mobile-nav" className={`mobile-nav${open ? " is-open" : ""}`} aria-hidden={!open}>
      <nav aria-label="Mobile navigation"><a onClick={close} href="#about">About</a><a onClick={close} href="#menu">Menu</a><a onClick={close} href="#visit">Visit</a><a onClick={close} href="#contact">Contact</a></nav>
      <a className="mobile-follow" href={instagramUrl} target="_blank" rel="noreferrer">Follow @jims_delhi_club ↗</a>
    </div>
  </>;
}

function MenuPreview() {
  const [active, setActive] = useState<(typeof filters)[number]["value"]>("all");
  const shown = active === "all" ? menuItems : menuItems.filter((item) => item.category === active);
  return <>
    <div className="menu-disclosure"><span className="eyebrow">A note on the board</span><p>Menus rotate. These are past favourites and illustrative clues, not today&apos;s menu. Check Instagram for the current board.</p></div>
    <div className="menu-controls" role="group" aria-label="Filter past menu examples">
      {filters.map((filter) => <button key={filter.value} type="button" className={active === filter.value ? "filter is-active" : "filter"} aria-pressed={active === filter.value} onClick={() => setActive(filter.value)}>{filter.label}</button>)}
    </div>
    <div className="menu-ledger" aria-live="polite">
      {shown.map((item, index) => <article className="menu-row" key={item.id}>
        <span className="menu-index">{String(index + 1).padStart(2, "0")}</span>
        <h3>{item.name}</h3><p>{item.description}</p><span className="historical-tag">Past mention</span>
      </article>)}
    </div>
    <p className="menu-footnote">Please ask the team about ingredients and allergens. Options can change with each board.</p>
  </>;
}

export default function SiteClient() {
  const [copied, setCopied] = useState(false);
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return <>
    <Header />
    <main id="main-content">
      <section id="home" className="hero">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">Stobswell · Dundee · Walk-in deli</p>
          <h1>Delhi flavours.<br /><em>Dundee spirit.</em></h1>
          <p className="hero-intro">A small Indian-inspired street-food counter on Albert Street, run by Jim Ferrie.</p>
          <div className="hero-actions"><a className="button button-orange" href="#visit">Plan your visit <span aria-hidden="true">↗</span></a><a className="text-link light-link" href="#menu">See past favourites <span aria-hidden="true">↓</span></a></div>
          <div className="hero-foot"><span>72 Albert Street</span><span>Dundee, Scotland</span></div>
        </div>
        <div className="hero-art" aria-label="Illustrated colour study inspired by a neighbourhood deli" role="img">
          <div className="art-topline"><span>GOOD FOOD</span><span>MADE IN DUNDEE</span></div>
          <div className="plate plate-back"></div><div className="plate plate-front"><span>J</span></div>
          <div className="art-label">A LITTLE<br />COUNTER<br />WITH BIG<br />FLAVOUR.</div>
          <div className="art-bottom"><span>ALBERT ST.</span><span>DD4 · EST. 2021</span></div>
          <span className="image-caption">Illustrative graphic · not a photograph of the shop</span>
        </div>
        <div className="hero-seal" aria-hidden="true"><span>J</span><small>JDC</small></div>
      </section>

      <section className="quick-facts" aria-label="At a glance"><span>Walk-ins welcome</span><span>About four counter seats</span><span>No delivery apps</span><span>Small batches, may sell out</span></section>

      <section id="about" className="section about-section">
        <div className="section-heading"><p className="eyebrow">01 / About</p><h2>A neighbourhood<br />counter, built slowly.</h2></div>
        <div className="about-copy"><p className="lead">Jim&apos;s Delhi Club grew from lockdown meal kits into a tiny Albert Street deli in late 2021.</p><p>Self-taught Dundonian chef James Ferrie brings Indian flavours to the kind of food you can carry down the street. The shop is known for its green exterior and a compact orange-and-blue interior, with around four seats at the counter.</p><p>It&apos;s walk-in only, mostly takeaway, and there are no third-party delivery apps. The kitchen received a Food Standards Agency Pass on 14 May 2026.</p><details className="source-notes"><summary>What this information is based on</summary><p>Background details are drawn from local press coverage and public listings. Seating, service details and opening times can change. The hygiene rating is from the published inspection dated 14 May 2026.</p></details></div>
        <div className="about-aside"><span className="aside-number">04</span><span className="aside-rule"></span><p>counter seats<br />reported in local coverage</p></div>
      </section>

      <section id="menu" className="section menu-section">
        <div className="section-heading"><p className="eyebrow">02 / The menu</p><h2>A short board.<br />A lot of character.</h2></div>
        <div className="menu-content"><MenuPreview /></div>
      </section>

      <section id="visit" className="section visit-section">
        <div className="section-heading"><p className="eyebrow">03 / Visit</p><h2>Find us on<br />Albert Street.</h2></div>
        <div className="visit-content">
          <div className="address-block"><span className="eyebrow">The deli</span><p className="address">72 Albert Street<br />Dundee, DD4 6QH<br />Scotland</p><a className="button button-green" href={mapsUrl} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a><p className="visit-note">Walk-ins only. Small batches can sell out before closing.</p></div>
          <div className="hours-block"><div className="hours-title"><span className="eyebrow">Reported opening times</span><span className="status-word">Check before travelling</span></div><div className="hours-table">
            {hours.map((row) => <div className={`hours-row${row.status === "conflicting" ? " conflict-row" : ""}`} key={row.day}><span>{row.day}</span><span>{row.time}</span>{row.status === "conflicting" && <small>Directories differ</small>}</div>)}
          </div><p className="hours-note">Third-party listings conflict on Friday closing, 5pm or 6pm. Older coverage also differs on the days open. Check Instagram for the latest hours before setting out.</p></div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-heading"><p className="eyebrow">04 / Keep in touch</p><h2>See what&apos;s<br />on the board.</h2></div>
        <div className="contact-actions"><a href={instagramUrl} target="_blank" rel="noreferrer" className="contact-link"><span>Instagram</span><strong>@jims_delhi_club</strong><span aria-hidden="true">↗</span></a><a href={mapsUrl} target="_blank" rel="noreferrer" className="contact-link"><span>Come by</span><strong>Get directions</strong><span aria-hidden="true">↗</span></a><button type="button" onClick={copyAddress} className="contact-link copy-link"><span>Save the address</span><strong>{copied ? "Address copied" : "Copy address"}</strong><span aria-hidden="true">{copied ? "Copied" : "+"}</span></button><p className="no-channels">No public phone number, email, booking form or delivery app ordering is listed.</p></div>
      </section>
    </main>
    <footer className="site-footer">
      <a href="#home" className="footer-mark">JIM&apos;S <span>DELHI CLUB</span></a><p className="footer-disclaimer">An independent concept project for Logout Spells. Not the official Jim&apos;s Delhi Club website.</p>
      <nav className="footer-nav" aria-label="Footer navigation"><a href="#about">About</a><a href="#menu">Menu</a><a href="#visit">Visit</a><a href="#contact">Contact</a></nav>
      <div className="footer-bottom"><span>72 Albert Street, Dundee, DD4 6QH</span><span>Illustrative graphic created for this concept project.</span><div><a href="/terms">Terms of Service</a><a href="/privacy">Privacy Policy</a></div><span>© {new Date().getFullYear()} Concept study</span></div>
    </footer>
  </>;
}
