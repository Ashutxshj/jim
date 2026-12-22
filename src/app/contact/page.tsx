import type { Metadata } from "next";
import { TileDivider } from "@/components/BrandMarks";
import { ContactActions } from "@/components/ContactActions";

export const metadata: Metadata = {
  title: "Contact & Action | Jim's Delhi Club (Concept)",
  description:
    "Verified links for Jim's Delhi Club in Dundee: Instagram @jims_delhi_club, Google Maps directions, and quick address copy.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner">
          <span className="eyebrow light">Verified Channels Only</span>
          <h1>Keep up with the next board.</h1>
          <p>
            Because Jim&apos;s runs lean without a phone line, email, or delivery apps, Instagram is the primary live channel for hours, drops, and sell-out notices.
          </p>
        </div>
      </section>
      <TileDivider variant="green" />

      <section className="contact-band">
        <div className="contact-grid">
          <div className="contact-copy">
            <span className="eyebrow light">Direct Links</span>
            <h2>Skip the guesswork before you walk down.</h2>
            <p>
              Tap any verified action to open Instagram, launch Google Maps straight to 72 Albert Street, or copy the postcode for later.
            </p>
          </div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
