import Link from "next/link";

export const metadata = { title: "Privacy Policy | Jim's Delhi Club concept" };

export default function PrivacyPage() {
  return <main className="legal-page"><Link className="legal-back" href="/">← Back to the concept</Link><p className="eyebrow">Logout Spells · Concept project</p><h1>Privacy Policy</h1><p className="legal-lead">This concept website does not ask you to create an account or submit personal details.</p>
    <h2>Data and storage</h2><p>The site has no contact forms, account system, analytics trackers or advertising cookies. The copy address control uses your browser clipboard only after you select it. This concept does not store that address or a record of the action.</p>
    <h2>External services</h2><p>Instagram and Google Maps links open services operated by other companies. Their privacy policies apply when you visit those services.</p>
    <h2>About this project</h2><p>This is an independent concept exercise for Logout Spells and is not the official Jim&apos;s Delhi Club website.</p>
  </main>;
}
