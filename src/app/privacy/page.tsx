import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Jim's Delhi Club Concept",
};

export default function PrivacyPage() {
  return (
    <article className="legal-wrap">
      <Link href="/" className="btn-action btn-outline" style={{ minHeight: 40, padding: "0 14px", fontSize: 13 }}>
        Back to Home
      </Link>
      <span className="eyebrow" style={{ marginTop: 28 }}>Legal</span>
      <h1>Privacy Policy</h1>
      <p className="legal-lead">
        This static concept website does not track visitors, set advertising cookies, or collect personal data.
      </p>

      <h2>1. Data Collection</h2>
      <p>
        There are no user accounts, contact forms, booking forms, newsletter signups, payment processors, or analytics trackers on this site. Clicking &ldquo;Copy Address&rdquo; writes the public street address directly to your device clipboard inside your browser and sends nothing to any server.
      </p>

      <h2>2. Interactive Map</h2>
      <p>
        On the Visit page, the embedded Google Map stays unloaded until you explicitly click &ldquo;Load Interactive Map.&rdquo; Loading the map connects your browser directly to Google Maps under Google&apos;s privacy policy.
      </p>

      <h2>3. External Links</h2>
      <p>
        Following outbound links to Instagram (@jims_delhi_club) or Google Maps takes you outside this concept site to third-party services with their own privacy practices.
      </p>
    </article>
  );
}
