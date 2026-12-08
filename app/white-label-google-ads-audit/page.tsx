import type { Metadata } from "next";
import { AUDIT_QUOTE_URLS } from "../../lib/enquiry";
import { AGENCY_AUDIT_URL, ALDER_CASE, AUDIT_CHECKLIST_URL, AUDIT_EXAMPLE_URL, AUDIT_PRESENT_URL, AUDIT_REPORT_URL } from "../../lib/site-content";

const title = "White-label Google Ads audits for agencies";
const description = "Get a white-label Google Ads audit with interactive charts, a prioritised action plan and built-in Present mode for client pitches and account reviews.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: AGENCY_AUDIT_URL },
  openGraph: {
    title,
    description,
    url: AGENCY_AUDIT_URL,
    siteName: "Aubit",
    type: "website",
    locale: "en_GB",
    images: [{ url: ALDER_CASE.image, alt: ALDER_CASE.imageAlt }],
  },
};

const useCases = [
  {
    title: "New business pitches",
    description: "Use evidence from the account to show a prospect which fixes your team would prioritise and why.",
  },
  {
    title: "Account handovers",
    description: "Give the incoming team a baseline on tracking, budgets and campaign structure before it makes changes.",
  },
  {
    title: "Client reviews",
    description: "Use the findings to discuss what’s changed in the account and agree with your client where to focus next.",
  },
];

export default function AgencyAuditPage() {
  return (
    <main id="main-content">
      <section className="hero audit-hero" aria-labelledby="agency-title">
        <div className="wrap audit-hero-layout">
          <div>
            <h1 id="agency-title">White-label Google Ads audits <em>for agencies</em></h1>
            <p className="hero-intro">We review your client’s Google Search campaigns and deliver an interactive report under your agency’s branding. You stay the client’s point of contact and your paid media team handles any account changes.</p>
            <div className="hero-actions">
              <a className="button button-gold" href={AUDIT_QUOTE_URLS.agency}>Get a fixed quote</a>
              <a className="button button-outline" href={AUDIT_EXAMPLE_URL}>View a sample audit</a>
            </div>
          </div>
          <div className="audit-brief">
            <h2>What you get</h2>
            <p>One HTML file you can share or present offline.</p>
            <dl>
              <div><dt>Executive summary</dt><dd>The findings that matter most.</dd></div>
              <div><dt>Interactive charts</dt><dd>Explore results by campaign and market, then open the evidence behind each recommendation.</dd></div>
              <div><dt>Prioritised action plan</dt><dd>See which fixes to tackle first and how to verify each change.</dd></div>
              <div><dt>Present mode</dt><dd>Take clients through the main findings and decisions in a built-in slide view. <a href={AUDIT_PRESENT_URL}>Try the sample presentation</a>.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="light-section section-space" aria-labelledby="agency-use-cases-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="agency-use-cases-title">When to bring us in</h2>
          </div>
          <ul className="process-grid audit-cards" role="list">
            {useCases.map(({ title, description }) => (
              <li className="process-step" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="work section-space" aria-labelledby="agency-scope-title">
        <div className="wrap audit-details">
          <div className="section-heading">
            <h2 id="agency-scope-title">Scope and delivery</h2>
            <p>We check campaign structure, bidding, search terms, ads, landing pages and conversion tracking.</p>
            <p className="section-link"><a href={AUDIT_REPORT_URL}>Explore the interactive report format</a></p>
            <p className="section-link"><a href={AUDIT_CHECKLIST_URL}>See the audit checklist</a></p>
          </div>
          <div className="audit-brief">
            <h3>Timing and fees</h3>
            <p>We agree a fixed fee upfront. Standard audits take about a week once we’ve agreed the scope and received read-only access or the agreed exports.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
