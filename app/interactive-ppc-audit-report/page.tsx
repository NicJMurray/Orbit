import type { Metadata } from "next";
import { AUDIT_QUOTE_URLS } from "../../lib/enquiry";
import {
  AGENCY_AUDIT_URL,
  ALDER_CASE,
  AUDIT_CHECKLIST_URL,
  AUDIT_EXAMPLE_URL,
  AUDIT_PRESENT_URL,
  AUDIT_REPORT_URL,
  AUDIT_URL,
} from "../../lib/site-content";
import "./report.css";

const title = "Interactive PPC audit report for Google Ads";
const description = "See an interactive PPC audit report for Google Ads, with sample findings, charts and a 90-day plan. Download a worksheet to structure your own audit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: AUDIT_REPORT_URL },
  openGraph: {
    title,
    description,
    url: AUDIT_REPORT_URL,
    siteName: "Aubit",
    type: "website",
    locale: "en_GB",
    images: [{ url: ALDER_CASE.image, alt: ALDER_CASE.imageAlt }],
  },
};

const brandShares = [
  { label: "Share of Search spend", value: 27.2 },
  { label: "Share of attributed purchase value", value: 57.2 },
] as const;

const sampleViews = [
  {
    title: "See what to fix first",
    description: "Start with the executive summary. Open a priority finding to see what we found, what to change and how to check whether the fix worked.",
    link: "View the priority findings",
    href: AUDIT_URL + "#priorities",
  },
  {
    title: "Explore the charts and evidence",
    description: "Explore paid search performance through interactive data visualisations. Switch between spend, purchase value and ROAS on the trend chart, or compare two markets on the globe.",
    link: "Explore the market atlas",
    href: AUDIT_URL + "#atlas",
  },
  {
    title: "Agree an action plan",
    description: "Use the 90-day plan to put the work in order. Check conversion tracking first, then decide what to test and what would justify moving more budget.",
    link: "Open the sample action plan",
    href: AUDIT_URL + "#plan",
  },
] as const;

export default function InteractiveAuditReport() {
  return (
    <main id="main-content">
      <section className="hero audit-hero" aria-labelledby="report-page-title">
        <div className="wrap audit-hero-layout">
          <div>
            <h1 id="report-page-title">Interactive Google Ads <em>audit reports</em></h1>
            <p className="hero-intro">See what to fix first, why it matters and how to check the change. Aubit gives marketing teams a visual PPC audit with a short executive summary, charts you can explore and a prioritised action plan.</p>
            <div className="hero-actions">
              <a className="button button-gold" href={AUDIT_URL}>Explore the sample report</a>
              <a className="button button-outline" href={AUDIT_PRESENT_URL}>Try Present mode</a>
            </div>
          </div>
          <figure className="audit-brief report-chart" aria-labelledby="report-chart-title">
            <figcaption>
              <p className="eyebrow"><span className="eyebrow-mark" aria-hidden="true" /> {ALDER_CASE.name} · Fictional data</p>
              <h2 id="report-chart-title">What brand search contributed</h2>
            </figcaption>
            <dl>
              {brandShares.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <span className="report-chart-track" aria-hidden="true"><span style={{ width: `${value}%` }} /></span>
                    <strong>{value}%</strong>
                  </dd>
                </div>
              ))}
            </dl>
            <p>Branded demand lifted the headline return. Compare brand and non-brand performance before deciding where to add spend.</p>
            <p className="section-link"><a href={AUDIT_URL}>See the full performance breakdown</a></p>
          </figure>
        </div>
      </section>

      <section className="light-section section-space" aria-labelledby="report-walkthrough-title">
        <div className="wrap">
          <div className="section-heading split-heading">
            <h2 id="report-walkthrough-title">From findings to decisions</h2>
            <p>A dense audit can leave you hunting for the next step. Follow the priorities in this fictional example, then open the campaign data when you want the detail.</p>
          </div>
          <ul className="process-grid audit-cards report-walkthrough">
            {sampleViews.map(({ title, description, link, href }) => (
              <li className="process-step" key={href}>
                <h3>{title}</h3>
                <p>{description}</p>
                <p className="section-link"><a href={href}>{link}</a></p>
              </li>
            ))}
          </ul>
          <p className="section-link"><a href={AUDIT_CHECKLIST_URL}>Use the Google Ads audit checklist</a> or <a href="/google-ads-audit-worksheet.csv" download>download the report worksheet (CSV)</a>.</p>
        </div>
      </section>

      <section className="work section-space" aria-labelledby="report-present-title">
        <div className="wrap audit-details">
          <div className="section-heading">
            <h2 id="report-present-title">Present the findings from the report</h2>
            <p>Use Present mode to walk a client through the account overview, key numbers and recommended changes. It also works as a quick read-through on your own before you dig into the evidence.</p>
            <p>The audit presentation and interactive report are in one HTML file. Open it in a browser and keep it for offline use.</p>
            <div className="hero-actions">
              <a className="button button-gold" href={AUDIT_PRESENT_URL}>Open the sample presentation</a>
              <a className="button button-outline" href={AUDIT_EXAMPLE_URL}>Read the worked example</a>
            </div>
          </div>
          <aside className="audit-brief" aria-labelledby="report-quote-title">
            <h3 id="report-quote-title">Get a report for your account</h3>
            <p>Tell us what you need to understand about your Google Search campaigns. We’ll agree the scope, fixed fee and delivery date.</p>
            <a className="button button-gold" href={AUDIT_QUOTE_URLS.brand}>Get a fixed quote</a>
            <p className="section-link"><a href={AGENCY_AUDIT_URL}>See white-label audits for agencies</a></p>
          </aside>
        </div>
      </section>
    </main>
  );
}
