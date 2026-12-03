import type { Metadata } from "next";
import { CopyFindingsTemplate } from "../../components/orbit/CopyFindingsTemplate";
import { AUDIT_QUOTE_URLS } from "../../lib/enquiry";
import { ALDER_ORBIT_CASE, AUDIT_CHECKLIST_URL, AUDIT_EXAMPLE_URL, AUDIT_URL } from "../../lib/site-content";

const title = "Google Ads audit checklist";
const description = "Run eight practical checks on your Google Search campaigns, from tracking and search terms to budgets and conversion value. Copy the findings template into a spreadsheet.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: AUDIT_CHECKLIST_URL },
  openGraph: {
    title,
    description,
    url: AUDIT_CHECKLIST_URL,
    siteName: "Orbit Audits",
    type: "website",
    locale: "en_GB",
    images: [{ url: ALDER_ORBIT_CASE.image, alt: ALDER_ORBIT_CASE.imageAlt }],
  },
};

const checks = [
  {
    title: "Conversion tracking",
    location: "Open the Conversions summary under Goals. Check which conversion goals each Search campaign uses and which actions are included.",
    flag: "A sale recorded by both the Google Ads tag and a GA4 import, or a campaign bidding towards an action that rarely becomes a customer.",
    action: "Trace a test order or enquiry through to the systems that receive it. Verify the recorded action, ID and value where available, then confirm which action the campaign should use for bidding.",
    reference: { href: "https://support.google.com/google-ads/answer/10995103?hl=en-GB", label: "Google Ads conversion goals" },
  },
  {
    title: "Account structure",
    location: "Review campaigns and ad groups by brand, market, product or service, and the intent of the searches they cover.",
    flag: "Branded searches dominate the combined return, or different markets and search intents share a budget despite having different goals.",
    action: "Report brand and non-brand performance separately. Compare each against its objective, then decide whether a change to budgets or structure would help.",
  },
  {
    title: "Search terms and negative keywords",
    location: "Open Search terms under Insights and reports. Add keyword, cost, conversions and, if you track it, conversion value. Sort by cost and check any attached negative keyword lists.",
    flag: "Repeated spend on searches outside the offer, or an active keyword blocked by a negative.",
    action: "Exclude clearly irrelevant searches at the narrowest level that solves the problem. Give relevant searches time to convert. Check shared lists before editing them and verify the intended ad is eligible afterwards.",
    reference: { href: "https://support.google.com/google-ads/answer/2472708?hl=en-GB", label: "Google Ads search terms report" },
  },
  {
    title: "Bidding and budgets",
    location: "In the campaign table, compare cost and results against targets. Add Search lost IS (budget) and Search lost IS (rank), and check recent changes before drawing conclusions.",
    flag: "A campaign meeting its target but missing eligible impressions because of budget, or a campaign losing impressions to Ad Rank rather than budget.",
    action: "Validate tracking and separate brand from non-brand before moving spend. If budget is the constraint, test a measured increase. If rank is the constraint, review bids and relevance first.",
    reference: { href: "https://support.google.com/google-ads/answer/7103314?hl=en-GB", label: "Google Ads impression share columns" },
  },
  {
    title: "Locations and networks",
    location: "Review location targets and exclusions in campaign settings. Check the matched locations report, then segment campaign results by network.",
    flag: "Spend in areas you cannot serve, or a network that looks efficient on reported conversions but delivers few qualified outcomes.",
    action: "Check whether the campaign targets people in your areas or also people interested in them. Compare Google Search and Search Partners using quality as well as cost before changing settings.",
    reference: { href: "https://support.google.com/google-ads/answer/1722038?hl=en-GB", label: "Google Ads location options" },
  },
  {
    title: "Ads and assets",
    location: "Review active Search ads and their assets alongside the highest-spend queries in each ad group.",
    flag: "An expired offer, a sitelink to a retired page, or headlines that promise something the landing page doesn’t deliver.",
    action: "Update the parts that create the mismatch. Check the ad copy and destination together before reviewing the new performance.",
  },
  {
    title: "Landing pages",
    location: "Review final URLs by campaign or ad group. Open the destinations on mobile and follow the path to purchase or enquiry.",
    flag: "A redirect to the wrong product, language or market, or a form that’s difficult to complete on mobile.",
    action: "Send the ad to the closest relevant page. Verify the destination and the conversion event after the change.",
  },
  {
    title: "Check what conversions are worth",
    location: "If you have CRM or order data, compare it with Google Ads over the same period. Only break results down by campaign if you can reliably match the records.",
    flag: "A low cost per lead hiding poor qualification, or strong reported revenue that includes orders later cancelled or refunded.",
    action: "Where the data supports it, compare cost per qualified lead or check net sales after refunds and cancellations. If you cannot verify the outcome, note that before using it to move budget.",
    reference: { href: "https://support.google.com/google-ads/answer/2998031?hl=en-GB", label: "Google Ads offline conversion imports" },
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
const findingsTemplate = [
  columns,
  workedFinding,
  ...checks.map(check => [check.title, "", "", "", ""]),
].map(row => row.join("\t")).join("\n");

export default function AuditChecklistPage() {
  return (
    <main id="main-content">
      <section className="hero audit-hero" aria-labelledby="checklist-title">
        <div className="wrap audit-hero-layout">
          <div>
            <h1 id="checklist-title">Google Ads <em>audit checklist</em></h1>
            <p className="hero-intro">Use these eight checks to review your own Google Search campaigns. See where to look, what to flag and what to fix first.</p>
            <div className="hero-actions">
              <a className="button button-lime" href="#audit-checks">Jump to the checks</a>
              <a className="button button-outline" href="#findings-template">Findings template</a>
            </div>
          </div>
          <aside className="audit-brief" aria-labelledby="checklist-prep-title">
            <h2 id="checklist-prep-title">Before you start</h2>
            <ul className="checklist-prep">
              <li>Write down the decision the audit needs to inform, such as where to put more budget.</li>
              <li>Export campaign performance, search terms and conversion actions for the same dates.</li>
              <li>Pick comparable periods and allow time for recent clicks to turn into conversions.</li>
              <li>Agree what counts as success: qualified leads, sales or revenue.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="light-section section-space" id="audit-checks" aria-labelledby="checks-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="checks-title">Eight checks for a Search account</h2>
          </div>
          <ol className="audit-card-grid checklist-list">
            {checks.map(check => (
              <li className="audit-card" key={check.title}>
                <h3>{check.title}</h3>
                <dl>
                  <div>
                    <dt>Where to look</dt>
                    <dd>{check.location}</dd>
                  </div>
                  <div>
                    <dt>What to flag</dt>
                    <dd>{check.flag}</dd>
                  </div>
                  <div>
                    <dt>What to do next</dt>
                    <dd>{check.action}</dd>
                  </div>
                </dl>
                {check.reference && <p className="section-link"><a href={check.reference.href}>{check.reference.label}</a></p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="light-section section-space" aria-labelledby="checklist-priority-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="checklist-priority-title">What to fix first</h2>
          </div>
          <ol className="process-grid checklist-list">
            <li className="process-step">
              <h3>Fix what breaks measurement or sales</h3>
              <p>Start with duplicate conversion actions, broken forms or ads sending people to the wrong page.</p>
            </li>
            <li className="process-step">
              <h3>Stop confirmed wasted spend</h3>
              <p>Act on irrelevant searches or areas you cannot serve. Record the evidence and check what the change affected.</p>
            </li>
            <li className="process-step">
              <h3>Test before scaling</h3>
              <p>Once you trust the data, make one material change at a time. Record the metric, change date and when you’ll review it.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="work section-space" id="findings-template" aria-labelledby="template-title">
        <div className="wrap">
          <div className="section-heading split-heading">
            <h2 id="template-title">Record your findings</h2>
            <p>Use one row per finding. Record the evidence, fix and how to verify it.</p>
          </div>
          <div className="findings-table-wrap" role="region" aria-label="Worked finding from the fictional audit" tabIndex={0}>
            <table className="findings-table">
              <caption>Worked example from the fictional Alder &amp; Orbit audit</caption>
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
          <CopyFindingsTemplate template={findingsTemplate} />
          <p className="section-link"><a href={AUDIT_URL}>Open the full interactive audit</a></p>
        </div>
      </section>

      <section className="light-section section-space" aria-labelledby="checklist-next-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="checklist-next-title">Get a second opinion</h2>
          </div>
          <p className="section-link"><a href={AUDIT_EXAMPLE_URL}>View a sample audit</a></p>
          <p>For a paid audit, we agree what to review based on your goals and the data you can share. We recommend what to fix first; your team makes the changes.</p>
          <p className="section-link"><a className="button button-ink" href={AUDIT_QUOTE_URLS.brand}>Get a fixed quote</a></p>
        </div>
      </section>
    </main>
  );
}
