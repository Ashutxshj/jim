import type { Metadata } from "next";
import Link from "next/link";
import { business, pressMentions, verificationMatrix } from "@/data/jimsData";
import { TileDivider } from "@/components/BrandMarks";
import { SkeletonImage } from "@/components/SkeletonImage";
import { ShieldSymbol } from "@/components/Symbols";

export const metadata: Metadata = {
  title: "About | Jim's Delhi Club (Concept)",
  description:
    "The research-grounded story of Jim's Delhi Club on Albert Street in Stobswell, Dundee, plus official hygiene and verification notes.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow light">About the Deli</span>
          <h1>Built slowly on Albert Street.</h1>
          <p>
            How lockdown meal kits became one of Stobswell&apos;s best-known walk-in Indian-inspired street-food counters.
          </p>
        </div>
      </section>
      <TileDivider variant="green" />

      <section className="band band-paper">
        <div className="band-inner split-grid">
          <div className="about-text">
            <p className="pull-lead">
              Jim&apos;s Delhi Club opened its physical storefront at 72 Albert Street in late 2021, run by self-taught Dundonian chef James &ldquo;Jim&rdquo; Ferrie.
            </p>
            <p>
              Earlier local coverage notes how the concept started during pandemic restrictions with home meal kits before taking over a tiny Stobswell unit. Press reviews highlight the shop&apos;s green exterior, warm orange-and-blue interior, and narrow wooden counter with around four stools.
            </p>
            <p>
              Rather than running a large dining room or joining Just Eat, Deliveroo, or Uber Eats, Jim&apos;s focuses on direct counter trade, concise rotating menus, and community atmosphere. Batches are limited and frequently sell out early.
            </p>
            <p>
              No personal quotes or unverified claims are invented on this page. Public Food Standards Agency / Dundee City Council records confirm a <strong>{business.fsaStatus}</strong> food hygiene inspection dated <strong>{business.fsaDate}</strong>.
            </p>
            <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/menu" className="btn-action btn-orange">
                Explore Menu Clues
              </Link>
              <Link href="/visit" className="btn-action btn-outline">
                Visit Information
              </Link>
            </div>
          </div>

          <SkeletonImage
            src="/images/deli-interior.jpg"
            alt="Illustrative Scottish street-food deli counter with green window frame, terracotta walls, slate-blue panelling, and four wooden stools"
            aspectClass="aspect-[4/3]"
            caption="Illustrative AI-generated concept visual inspired by press descriptions. Not a photograph of Jim's Delhi Club."
          />
        </div>
      </section>

      <section className="band band-surface">
        <div className="band-inner">
          <div className="section-head">
            <span className="eyebrow">Sources &amp; Public Records</span>
            <h2>Press mentions and hygiene record.</h2>
          </div>
          <div className="press-grid">
            {pressMentions.map((item) => (
              <div className="press-item" key={item.source}>
                <div className="press-source" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {item.source === "Food Standards Agency" && <ShieldSymbol size={19} />}
                  <span>{item.source}</span>
                </div>
                <p className="press-detail">{item.detail}</p>
                <p className="press-note">{item.note}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 44 }}>
            <span className="eyebrow">Verification Matrix</span>
            <h2 style={{ font: "600 28px/1.2 var(--serif)", color: "var(--green-deep)", marginTop: 8 }}>
              What is verified vs. what still needs live checking
            </h2>
            <div className="verification-table">
              {verificationMatrix.map((row) => (
                <div className="verification-row" key={row.topic}>
                  <strong>{row.topic}</strong>
                  <span className="v-status">{row.status}</span>
                  <span>{row.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
