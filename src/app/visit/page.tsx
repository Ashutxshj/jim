import type { Metadata } from "next";
import { TileDivider } from "@/components/BrandMarks";
import { VisitPanel } from "@/components/VisitPanel";

export const metadata: Metadata = {
  title: "Visit Us | Jim's Delhi Club (Concept)",
  description:
    "Address, Google Maps directions, interactive privacy-friendly map, and reported opening hours for Jim's Delhi Club at 72 Albert Street, Dundee, DD4 6QH.",
};

export default function VisitPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow light">72 Albert Street · DD4 6QH</span>
          <h1>Visit the counter in Stobswell.</h1>
          <p>
            Walk-ins only, roughly four seats inside, and takeaway batches that frequently sell out early. Check reported opening hours and confirm live on Instagram before travelling.
          </p>
        </div>
      </section>
      <TileDivider variant="green" />

      <section className="band band-green-tint">
        <div className="band-inner">
          <VisitPanel showMapToggle />
        </div>
      </section>
    </>
  );
}
