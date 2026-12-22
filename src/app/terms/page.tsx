import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Jim's Delhi Club Concept",
};

export default function TermsPage() {
  return (
    <article className="legal-wrap">
      <Link href="/" className="btn-action btn-outline" style={{ minHeight: 40, padding: "0 14px", fontSize: 13 }}>
        Back to Home
      </Link>
      <span className="eyebrow" style={{ marginTop: 28 }}>Legal</span>
      <h1>Terms of Service</h1>
      <p className="legal-lead">
        This website is an unofficial concept study created for the Logout Spells Tech Intern Assignment.
      </p>

      <h2>1. Non-Affiliation</h2>
      <p>
        This project is not affiliated with, endorsed by, sponsored by, or published as the official website of Jim&apos;s Delhi Club. All business names and trademarks belong to their respective owners.
      </p>

      <h2>2. Accuracy of Information</h2>
      <p>
        Menu examples, indicative price clues, and reported opening times are gathered from public press and third-party directories solely for demonstration. Always confirm live dishes, prices, allergens, and opening hours directly via @jims_delhi_club or in person at 72 Albert Street, Dundee, DD4 6QH.
      </p>

      <h2>3. Illustrative Imagery</h2>
      <p>
        Food photographs and the counter interior visual displayed on this site are AI-generated illustrative images used purely for concept presentation. They are not actual photographs of Jim&apos;s Delhi Club or its dishes.
      </p>

      <h2>4. External Links</h2>
      <p>
        Links to Instagram and Google Maps lead to third-party platforms governed by their own terms and privacy policies.
      </p>
    </article>
  );
}
