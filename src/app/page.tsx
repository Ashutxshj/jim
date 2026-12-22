import Link from "next/link";
import { business, pressMentions, verificationMatrix } from "@/data/jimsData";
import { HeritageCrest, TileDivider } from "@/components/BrandMarks";
import { PhotoMarquee } from "@/components/PhotoMarquee";
import { SkeletonImage } from "@/components/SkeletonImage";
import { MenuLedger } from "@/components/MenuLedger";
import { VisitPanel } from "@/components/VisitPanel";
import { ContactActions } from "@/components/ContactActions";
import { ExternalSymbol, InstagramSymbol, ShieldSymbol } from "@/components/Symbols";

export default function HomePage() {
  return (
    <>
      {/* 1. HOME / HERO: Grand restaurant entrance backdrop, dark scrim, custom crest, clear CTAs */}
      <section id="home" className="hero-banner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-restaurant.jpg"
          alt="Warmly lit restaurant interior with forest-green archways, terracotta walls, and glowing brass pendant lamps"
          className="hero-bg-photo"
          loading="eager"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-crest-wrap">
            <HeritageCrest size={114} />
          </div>
          <p className="eyebrow light">72 Albert Street · Stobswell · Dundee</p>
          <h1>
            Delhi street food, <em>Dundee counter spirit.</em>
          </h1>
          <p className="hero-sub">
            A tiny walk-in micro-deli founded by James Ferrie, serving short rotating Indian-inspired menus until the batch sells out.
          </p>
          <div className="hero-cta-row">
            <Link href="/menu" className="btn-action btn-orange">
              Explore Menu Clues
            </Link>
            <Link href="/visit" className="btn-action btn-outline-light">
              Plan Your Visit
            </Link>
          </div>
          <p className="hero-meta-note">
            Walk-ins only · About four counter seats · No delivery apps
          </p>
        </div>
      </section>

      <TileDivider variant="green" />

      {/* Smooth Picture Marquee Reel */}
      <section className="marquee-band" aria-label="Dish and deli photo reel">
        <div className="marquee-band-head">
          <span className="eyebrow">Street-Food Reel</span>
          <p>
            Visit{" "}
            <a href={business.instagramUrl} target="_blank" rel="noreferrer">
              {business.instagramHandle}
            </a>{" "}
            for real shop photos
          </p>
        </div>
        <PhotoMarquee variant="strip" />
      </section>

      {/* 2. ABOUT: Research-grounded story + illustrative green/orange/blue deli interior */}
      <section id="about" className="band band-paper">
        <div className="band-inner split-grid">
          <div className="about-text">
            <div className="section-head" style={{ marginBottom: 24 }}>
              <span className="eyebrow">About the Deli</span>
              <h2>A small Stobswell counter built on short, rotating boards.</h2>
            </div>
            <p className="pull-lead">
              Jim&apos;s Delhi Club began as lockdown home meal kits before opening its physical doors on Albert Street in late 2021.
            </p>
            <p>
              Run by self-taught Dundonian chef James &ldquo;Jim&rdquo; Ferrie, the shop pairs bold Indian street-food flavours with playful Scottish deli formats. Local press describes its green exterior opening onto a compact orange-and-blue room with roughly four wooden counter stools.
            </p>
            <p>
              Trade is strictly walk-in and largely takeaway. There are no table reservations and no Just Eat, Deliveroo, or Uber Eats apps, keeping the focus on queues, regulars, and food made in small batches.
            </p>

            <div className="fact-ledger">
              <div className="fact-row">
                <span>Food Hygiene Rating</span>
                <strong>{business.fsaStatus} (inspected {business.fsaDate})</strong>
              </div>
              <div className="fact-row">
                <span>Seating &amp; Service</span>
                <strong>Walk-in only, ~4 counter seats</strong>
              </div>
              <div className="fact-row">
                <span>Typical Price Band</span>
                <strong>Reported £1 to £10 per item</strong>
              </div>
            </div>

            <div style={{ marginTop: 26, display: "flex", flexWrap: "wrap", gap: 14 }}>
              <Link href="/about" className="btn-action btn-green">
                Read Full Story &amp; Sources
              </Link>
              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-action btn-outline"
              >
                <InstagramSymbol size={17} />
                <span>{business.instagramHandle}</span>
                <ExternalSymbol size={13} />
              </a>
            </div>
          </div>

          <div>
            <SkeletonImage
              src="/images/deli-interior.jpg"
              alt="Street-food deli interior with green window frame, terracotta walls, blue panelling, and four wooden counter stools"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Anjappar-Inspired 2x2 Dish Showcase Band */}
      <section className="band band-green-solid">
        <div className="band-inner showcase-grid">
          <div className="mosaic-2x2">
            <Link href="/menu" className="mosaic-tile" aria-label="View Butter Chicken Naanwich in menu">
              <SkeletonImage
                src="/images/naanwich.jpg"
                alt="Butter chicken naanwich"
                aspectClass="aspect-[4/3]"
              />
              <span className="mosaic-tile-label">Butter Chicken Naanwich</span>
            </Link>
            <Link href="/menu" className="mosaic-tile" aria-label="View Keema Kati Roll in menu">
              <SkeletonImage
                src="/images/kati-roll.jpg"
                alt="Keema kati roll"
                aspectClass="aspect-[4/3]"
              />
              <span className="mosaic-tile-label">Keema Kati Roll</span>
            </Link>
            <Link href="/menu" className="mosaic-tile" aria-label="View Vegetable Curry in menu">
              <SkeletonImage
                src="/images/veggie-curry.jpg"
                alt="Seasonal vegetable curry"
                aspectClass="aspect-[4/3]"
              />
              <span className="mosaic-tile-label">Vegetable Curry</span>
            </Link>
            <Link href="/menu" className="mosaic-tile" aria-label="View Mango Lassi in menu">
              <SkeletonImage
                src="/images/mango-lassi.jpg"
                alt="Mango lassi"
                aspectClass="aspect-[4/3]"
              />
              <span className="mosaic-tile-label">Mango Lassi</span>
            </Link>
          </div>

          <div className="mosaic-copy">
            <span className="eyebrow light">From Past Press Mentions</span>
            <h2>Rotating specials, bold spice, nothing bloated.</h2>
            <p>
              From the much-cited Butter Chicken Naanwich on sourdough naan to spiced keema kati rolls, rotating curries, and chilled mango lassi, Jim&apos;s keeps the board tight so everything sells out fresh.
            </p>
            <Link href="/menu" className="btn-action btn-orange">
              Open Full Menu Clues
            </Link>
          </div>
        </div>
      </section>

      <TileDivider variant="cream" />

      {/* 3. MENU: Filterable dish cards with honest disclosure */}
      <section id="menu" className="band band-light">
        <div className="band-inner">
          <div className="section-head">
            <span className="eyebrow">The Menu Board</span>
            <h2>Past favourites &amp; illustrative clues.</h2>
            <p className="lead">
              Filter examples drawn from local reviews and restaurant listings. Check Instagram before visiting for today&apos;s actual board.
            </p>
          </div>
          <MenuLedger showImages />
        </div>
      </section>

      {/* 4. VISIT US */}
      <section id="visit" className="band band-green-tint">
        <div className="band-inner">
          <div className="section-head">
            <span className="eyebrow">Visit Us</span>
            <h2>Find us on Albert Street.</h2>
          </div>
          <VisitPanel showMapToggle />
        </div>
      </section>

      {/* Press & Official Hygiene Verification */}
      <section className="band band-paper" aria-label="Press and food hygiene verification">
        <div className="band-inner">
          <div className="section-head">
            <span className="eyebrow">Public Records &amp; Press</span>
            <h2>Grounded in verified Dundee coverage.</h2>
          </div>
          <div className="press-grid">
            {pressMentions.map((item) => (
              <div className="press-item" key={item.source}>
                <div className="press-source" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {item.source === "Food Standards Agency" && (
                    <ShieldSymbol size={19} />
                  )}
                  <span>{item.source}</span>
                </div>
                <p className="press-detail">{item.detail}</p>
                <p className="press-note">{item.note}</p>
              </div>
            ))}
          </div>

          <details className="verification-accordion">
            <summary>View full verified vs. needs-checking breakdown</summary>
            <div className="verification-table">
              {verificationMatrix.map((row) => (
                <div className="verification-row" key={row.topic}>
                  <strong>{row.topic}</strong>
                  <span className="v-status">{row.status}</span>
                  <span>{row.detail}</span>
                </div>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* 5. CONTACT & ACTION */}
      <section id="contact" className="contact-band">
        <div className="contact-grid">
          <div className="contact-copy">
            <span className="eyebrow light">Contact &amp; Action</span>
            <h2>See what is on the board this week.</h2>
            <p>
              Follow {business.instagramHandle} for live menu drops and sell-out notices, open directions to Stobswell, or copy the Albert Street address for your map app.
            </p>
          </div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
