import type { Metadata } from "next";
import { AUDIT_QUOTE_URLS } from "../../lib/enquiry";
import {
  AGENCY_AUDIT_URL,
  ALDER_CASE,
  AUDIT_CHECKLIST_URL,
  AUDIT_DOWNLOAD_URL,
  AUDIT_EXAMPLE_URL,
  AUDIT_PRESENT_URL,
  AUDIT_REPORT_URL,
  AUDIT_URL,
} from "../../lib/site-content";

const title = "Google Ads audit example";
const description = "Explore an interactive Google Ads audit example with performance charts, prioritised fixes and a 90-day plan. Try Present mode or download the sample HTML.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: AUDIT_EXAMPLE_URL },
  openGraph: {
    title,
    description,
    url: AUDIT_EXAMPLE_URL,
    siteName: "Aubit",
    type: "website",
    locale: "en_GB",
    images: [{ url: ALDER_CASE.image, alt: ALDER_CASE.imageAlt }],
  },
};

const findings = [
  {
    title: "US purchases could be counted twice",
    evidence: "The US Category campaign used purchases from the Google Ads tag and Google Analytics for bidding. One test order was recorded in both.",
    action: "Check both actions against orders and choose one verified purchase action for bidding.",
    verification: "Place a test order and confirm one primary purchase with the correct order ID, value and currency.",
  },
  {
    title: "A shared negative blocked a UK product term",
    evidence: "The UK product campaign targeted “portable table lamp”. A shared negative keyword list blocked that same search.",
    action: "Resolve the conflict for the affected campaign after checking where else the shared list is used.",
    verification: "Preview the search to confirm the intended ad can show and check that it opens the right product page.",
  },
  {
    title: "Brand searches hid weaker returns",
    evidence: "Category campaigns in the US, France and Germany picked up searches for the retailer’s name. That lifted the overall return and obscured how non-brand searches performed.",
    action: "Report brand and non-brand searches separately in each market before moving budget.",
    verification: "Compare sales value per pound spent on non-brand searches and check total orders across both groups.",
  },
];

export default function AuditExamplePage() {
  return (
    <main id="main-content">
      <section className="hero audit-hero" aria-labelledby="audit-example-title">
        <div className="wrap audit-hero-layout">
          <div>
            <p className="eyebrow"><span className="eyebrow-mark" aria-hidden="true" /> Alder &amp; Vale · Fictional example</p>
            <h1 id="audit-example-title">Google Ads <em>audit example</em></h1>
            <p className="hero-intro">See how a Google Ads audit flags duplicate purchases, blocked product searches and brand traffic that masks weaker results. The fictional report includes charts for 12 markets.</p>
            <div className="hero-actions">
              <a className="button button-gold" href={AUDIT_URL}>Open the interactive report</a>
              <a className="button button-outline" href={AUDIT_DOWNLOAD_URL} download="Aubit-Sample-Audit.html">Download HTML</a>
            </div>
            <p className="section-link"><a href={AUDIT_PRESENT_URL}>Open the sample in Present mode</a></p>
            <p className="section-link"><a href={AUDIT_QUOTE_URLS.agency}>Get a quote for an agency client</a></p>
          </div>
          <img
            className="audit-example-image"
            src={ALDER_CASE.image}
            alt={ALDER_CASE.imageAlt}
            width={720}
            height={720}
          />
        </div>
      </section>

      <section className="light-section section-space" aria-labelledby="audit-findings-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="audit-findings-title">Three findings and how to verify the fixes</h2>
          </div>
          <ol className="process-grid audit-cards">
            {findings.map(finding => (
              <li className="process-step" key={finding.title}>
                <h3>{finding.title}</h3>
                <p>{finding.evidence}</p>
                <p className="audit-action"><strong>Recommended fix</strong> {finding.action}</p>
                <p className="audit-action"><strong>How to verify</strong> {finding.verification}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="work section-space" aria-labelledby="audit-next-title">
        <div className="wrap audit-details">
          <div className="section-heading">
            <h2 id="audit-next-title">For your paid media team</h2>
            <p>Aubit reviews the account and recommends which fixes to prioritise. Your paid media team decides which changes to make and handles implementation.</p>
            <p className="section-link"><a href={AUDIT_REPORT_URL}>See how the interactive audit report works</a></p>
            <p className="section-link"><a href={AUDIT_CHECKLIST_URL}>Use the audit checklist</a></p>
          </div>
          <div className="audit-brief">
            <h3>Want this for your account?</h3>
            <p>Tell us which markets you run in and what you want to check. You don’t need to send account data to ask for a quote.</p>
            <a className="button button-gold" href={AUDIT_QUOTE_URLS.brand}>Get a quote for your account</a>
            <p className="section-link"><a href={AUDIT_QUOTE_URLS.agency}>Get a quote for an agency client</a></p>
            <p className="section-link"><a href={AGENCY_AUDIT_URL}>See white-label audits for agencies</a></p>
          </div>
        </div>
      </section>
    </main>
  );
}
