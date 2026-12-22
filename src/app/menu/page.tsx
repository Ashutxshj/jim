import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/data/jimsData";
import { TileDivider } from "@/components/BrandMarks";
import { MenuLedger } from "@/components/MenuLedger";
import { ExternalSymbol, InstagramSymbol } from "@/components/Symbols";

export const metadata: Metadata = {
  title: "Menu Clues | Jim's Delhi Club (Concept)",
  description:
    "Historical and illustrative street-food menu clues for Jim's Delhi Club in Dundee, including past favourites like butter chicken naanwich and keema kati roll.",
};

export default function MenuPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow light">Rotating Board</span>
          <h1>Short menus, big street flavour.</h1>
          <p>
            Jim&apos;s rotates its concise board regularly. Browse past press favourites below as illustrative clues, then check Instagram for what is cooking this week.
          </p>
        </div>
      </section>
      <TileDivider variant="green" />

      <section className="band band-light">
        <div className="band-inner">
          <MenuLedger showImages />
          <div style={{ marginTop: 40, display: "flex", flexWrap: "wrap", gap: 14 }}>
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-action btn-orange"
            >
              <InstagramSymbol size={18} />
              <span>Check Live Board on Instagram</span>
              <ExternalSymbol size={14} />
            </a>
            <Link href="/visit" className="btn-action btn-green">
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
