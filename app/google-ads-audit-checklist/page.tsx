import type { Metadata } from "next";
import { AUDIT_QUOTE_URLS } from "../../lib/enquiry";
import { ALDER_CASE, AUDIT_CHECKLIST_URL, AUDIT_EXAMPLE_URL, AUDIT_REPORT_URL } from "../../lib/site-content";

const title = "Google Ads audit checklist";
const description = "Use this eight-point Google Ads audit checklist and download the CSV worksheet. Check conversion tracking, search terms and budgets, then prioritise each fix.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: AUDIT_CHECKLIST_URL },
  openGraph: {
    title,
    description,
    url: AUDIT_CHECKLIST_URL,
    siteName: "Aubit",
    type: "website",
    locale: "en_GB",
    images: [{ url: ALDER_CASE.image, alt: ALDER_CASE.imageAlt }],
  },
};

const checks = [
  {
    title: "Conversion tracking",
    review: "We check which actions your Search campaigns count and optimise towards, and whether the available evidence backs them up.",
    flag: "The same sale counted twice, or campaigns bidding towards actions that don’t reflect a sale or a useful enquiry.",
  },
  {
    title: "Account structure",
    review: "We review how campaigns and ad groups are split by brand, market, product or service. We compare brand and non-brand performance separately.",
    flag: "Brand searches making overall returns look stronger, or different markets sharing a budget despite having different goals.",
  },
  {
    title: "Search terms and negative keywords",
    review: "We look at the searches your ads actually appeared for, where spend went and whether exclusions are working as intended.",
    flag: "Spend on searches unrelated to what you sell, or a shared negative keyword blocking a search you want to show up for.",
  },
  {
    title: "Bidding and budgets",
    review: "We review bid strategies, performance targets and budget allocation. We look at whether budget or Ad Rank is limiting visibility.",
    flag: "Where there may be room to spend more, where to hold back and where a bigger budget may not solve the problem.",
  },
  {
    title: "Locations and networks",
    review: "We review which locations and networks your campaigns can reach. Where reporting allows, we compare performance across them.",
    flag: "Ads reaching beyond the areas you serve, or Search Partners performance that needs a separate look before you make a decision.",
  },
  {
    title: "Ads and assets",
    review: "We review how well Search ads, offers and sitelinks match the searches they show for and the pages they send people to.",
    flag: "An expired offer, a sitelink to a retired page or an ad that promises something the landing page doesn’t deliver.",
  },
  {
    title: "Landing pages",
    review: "We review the pages your Search ads send people to and look for obvious friction on the path to purchase or enquiry.",
    flag: "Traffic sent to the wrong product or market, or a broken link or form getting in the way.",
  },
  {
    title: "Lead quality and sales value",
    review: "Where CRM or order data is available and in scope, we check whether reported conversions turn into qualified leads or net sales.",
    flag: "Cheap leads that don’t qualify or revenue that still includes refunds. If we can’t verify the outcome, we say so.",
  },
];

const columns = ["Check", "Evidence", "Priority", "Next action", "How to verify"];
const workedFinding = [
  "Search terms and negative keywords",
  "In the fictional UK Product intent campaign, an attached shared negative list blocks the enabled [portable table lamp] keyword.",
  "High",
  "Resolve the conflict for the affected campaign.",
  "Confirm eligibility and check the intended ad and final URL.",
];
export default function AuditChecklistPage() {
  return (
    <main id="main-content">
      <section className="hero audit-hero" aria-labelledby="checklist-title">
        <div className="wrap audit-hero-layout">
          <div>
            <h1 id="checklist-title">Google Ads <em>audit checklist</em></h1>
            <p className="hero-intro">Work through eight checks for Google Search campaigns. Use the worksheet to record evidence, prioritise fixes and agree how to verify them.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="/google-ads-audit-worksheet.csv" download>Download the worksheet (CSV)</a>
              <a className="button button-outline" href="#audit-checks">See the eight checks</a>
            </div>
          </div>
          <aside className="audit-brief" aria-labelledby="checklist-prep-title">
            <h2 id="checklist-prep-title">What you get back</h2>
            <ul className="checklist-prep">
              <li>An interactive report with visual charts and the evidence behind each finding.</li>
              <li>Clear priorities, recommended fixes and how to verify them.</li>
              <li>We recommend the changes. Your team decides what to implement.</li>
            </ul>
            <p className="section-link"><a href={AUDIT_REPORT_URL}>See the interactive report format</a></p>
          </aside>
        </div>
      </section>

      <section className="light-section section-space" id="audit-checks" aria-labelledby="checks-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="checks-title">Eight things we check in a Google Search audit</h2>
          </div>
          <ol className="audit-card-grid checklist-list">
            {checks.map(check => (
              <li className="audit-card" key={check.title}>
                <h3>{check.title}</h3>
                <dl>
                  <div>
                    <dt>What we review</dt>
                    <dd>{check.review}</dd>
                  </div>
                  <div>
                    <dt>What we flag</dt>
                    <dd>{check.flag}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="light-section section-space" aria-labelledby="checklist-priority-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="checklist-priority-title">How we prioritise the findings</h2>
          </div>
          <ol className="process-grid audit-cards checklist-list">
            <li className="process-step">
              <h3>Measurement and broken journeys</h3>
              <p>We put issues that distort results or block sales and enquiries first.</p>
            </li>
            <li className="process-step">
              <h3>Confirmed wasted spend</h3>
              <p>We show where spend is going to irrelevant searches or areas you can’t serve, and what we’d change.</p>
            </li>
            <li className="process-step">
              <h3>Opportunities to test</h3>
              <p>If there’s a case for moving budget, we explain what we’d test and what would tell us it worked.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="work section-space" id="findings-template" aria-labelledby="template-title">
        <div className="wrap">
          <div className="section-heading split-heading">
            <h2 id="template-title">What a finding looks like</h2>
            <p>The report shows what we found, why it matters and what we recommend your team does next.</p>
          </div>
          <div className="findings-table-wrap" role="region" aria-label="Worked finding from the fictional audit" tabIndex={0}>
            <table className="findings-table">
              <caption>Worked example from the fictional Alder &amp; Vale audit</caption>
              <thead>
                <tr>{columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{workedFinding[0]}</th>
                  {workedFinding.slice(1).map(value => <td key={value}>{value}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="section-link"><a href={AUDIT_EXAMPLE_URL}>See three findings in the sample Google Ads audit</a></p>
        </div>
      </section>

      <section className="light-section section-space" aria-labelledby="checklist-next-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="checklist-next-title">Get a Google Ads audit</h2>
          </div>
          <p>We agree the scope up front based on your goals and the data you can share.</p>
          <p className="section-link"><a className="button button-ink" href={AUDIT_QUOTE_URLS.brand}>Get a fixed quote</a></p>
        </div>
      </section>
    </main>
  );
}
