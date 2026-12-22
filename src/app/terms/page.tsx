import Link from "next/link";

export const metadata = { title: "Terms of Service | Jim's Delhi Club concept" };

export default function TermsPage() {
  return <main className="legal-page"><Link className="legal-back" href="/">← Back to the concept</Link><p className="eyebrow">Logout Spells · Concept project</p><h1>Terms of Service</h1><p className="legal-lead">This is an independent student concept exercise. It is not the official website of Jim&apos;s Delhi Club and is not affiliated with or endorsed by the business.</p>
    <h2>Information on this site</h2><p>Business details are presented for a design assignment. Menu items are historical examples and may not be available. Opening times are third-party reports and include a known Friday discrepancy. Confirm current information with Jim&apos;s Delhi Club on Instagram before visiting.</p>
    <h2>Intellectual property</h2><p>The original code and concept design belong to their respective creators. Jim&apos;s Delhi Club name and any associated marks belong to their owners. External sites and services keep their own terms.</p>
    <h2>External links</h2><p>Links to Instagram and Google Maps are provided for convenience. This project does not control their content, availability or policies.</p>
  </main>;
}
