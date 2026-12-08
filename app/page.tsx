import type { Metadata } from "next";
import { Globe } from "../components/orbit/Globe";
import { ExampleWork } from "../components/orbit/ExampleWork";
import { Contact } from "../components/orbit/Contact";
import {
  AGENCY_AUDIT_URL,
  AUDIT_CHECKLIST_URL,
  AUDIT_EXAMPLE_URL,
  AUDIT_PILLARS,
  FAQ,
  SITE_ORIGIN,
} from "../lib/site-content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const PROCESS = [
  { title: "Agree the scope", copy: "Tell us which accounts and markets to review. We’ll agree a fixed fee and delivery date." },
  { title: "Share access", copy: "Give us read-only access or send the agreed exports." },
  { title: "Get your report", copy: "Standard audits take about a week once we have access or the exports." },
] as const;

function PillarArt({ type }: { type: (typeof AUDIT_PILLARS)[number]["id"] }) {
  return (
    <div className={"pillar-art pillar-" + type} aria-hidden="true">
      <svg viewBox="0 0 320 108" fill="none" preserveAspectRatio="xMidYMid meet">
        {type === "structure" ? (
          <>
            <path d="M160 28V49M56 72V49h208v23M160 49v23" stroke="#80927b" strokeDasharray="3.5 4" />
            <rect x="121" y="12" width="78" height="25" rx="5" fill="#425e42" />
            <circle cx="135" cy="24.5" r="3.5" fill="#dbf69e"/>
            <path d="M145 24.5h39" stroke="#d8edc3" strokeWidth="2" strokeLinecap="round" />
            {[23, 127, 231].map((x, i) => <g key={x}><rect x={x} y="65" width="66" height="25" rx="5" fill={i === 1 ? "#d5e7b9" : "#ecf2e8"} stroke="#b6c4af" /><circle cx={x+13} cy="77.5" r="3" fill="#65805a"/><path d={"M"+(x+23)+" 77.5h30"} stroke="#88a17e" strokeWidth="2" strokeLinecap="round" /></g>)}
          </>
        ) : type === "query" ? (
          <>
            {[30, 54, 78].map((y, i) => (
              <g key={y}>
                <rect x="22" y={y-8} width={79+i*23} height="16" rx="3" fill={i === 1 ? "#a4be80" : "#c2d2b8"} />
                <path d={"M"+(105+i*23)+" "+y+"h"+(127-i*23)} stroke="#a2b49a" strokeDasharray="3 4" />
                <circle cx="241" cy={y} r="6.5" fill={i === 1 ? "#4c6d40" : "#ccdac5"} />
                <path d={"M254 "+y+"h34"} stroke={i === 1 ? "#6a865e" : "#a2b49a"} strokeWidth="2.2" strokeLinecap="round" />
              </g>
            ))}
          </>
        ) : (
          <>
            <path d="M25 27h270M25 52h270M25 77h270" stroke="#bdc9b7" strokeDasharray="3 5" />
            <path d="M26 78 61 65 93 74 126 49 161 53 194 44 228 54 260 30 294 24v64H26Z" fill="url(#plot-light)" />
            <path d="M26 78 61 65 93 74 126 49 161 53 194 44 228 54 260 30 294 24" stroke="#416a39" strokeWidth="2.3" strokeLinejoin="round" />
            <circle cx="260" cy="30" r="12" fill="#5a8238" fillOpacity=".14" />
            <circle cx="260" cy="30" r="4.1" fill="#4b7438" stroke="#f4f7ec" strokeWidth="1.5" />
            <defs><linearGradient id="plot-light" x1="160" x2="160" y1="24" y2="88" gradientUnits="userSpaceOnUse"><stop stopColor="#a9c38c" stopOpacity=".55" /><stop offset="1" stopColor="#a9c38c" stopOpacity=".04" /></linearGradient></defs>
          </>
        )}
      </svg>
    </div>
  );
}

function ProcessIcon({ i }: { i: number }) {
  return <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
    {i === 0 ? <>
      <circle cx="15" cy="15" r="8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="15" cy="15" r="2.5" fill="currentColor" />
      <path d="M15 2v6m0 14v6M2 15h6m14 0h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </> : i === 1 ? <>
      <path d="M3 15S7 8 15 8s12 7 12 7-4 7-12 7S3 15 3 15Z" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="15" cy="15" r="3.75" stroke="currentColor" strokeWidth="1.45" />
    </> : <>
      <rect x="6" y="4.5" width="18" height="21" rx="2.5" stroke="currentColor" strokeWidth="1.45" />
      <path d="M10.5 10h9m-9 4.5h9m-9 4.5h5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
    </>}
  </svg>;
}

export default function Home() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Aubit",
        url: SITE_ORIGIN + "/",
        logo: SITE_ORIGIN + "/favicon.svg",
        description: "Independent Google Ads audits for agencies and in-house marketing teams.",
      }) }} />
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <h1 id="hero-title">Independent <br />Google Ads <em>audits</em></h1>
            <p className="hero-intro">We review Google Search campaigns for agencies and in-house teams. You get an interactive report with the evidence and a prioritised list of fixes for your paid media team to implement.</p>
            <div className="hero-actions">
              <a className="button button-lime" href={AUDIT_EXAMPLE_URL}>View a sample audit</a>
              <a className="button button-outline" href="#contact">Get a fixed quote</a>
            </div>
          </div>
          <div className="hero-globe"><Globe /></div>
        </div>
      </section>

      <section className="services light-section section-space" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="services-title">What we audit<span className="green-period">.</span></h2>
          </div>
          <div className="pillar-grid">
            {AUDIT_PILLARS.map(item => (
              <article key={item.id} className="pillar-card">
                <PillarArt type={item.id} />
                <div className="pillar-copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="section-link"><a href={AUDIT_CHECKLIST_URL}>See the Google Ads audit checklist</a></p>
          <section className="audit-card report-summary" aria-labelledby="report-title">
            <div>
              <h3 id="report-title">What you get<span className="green-period">.</span></h3>
              <p>One interactive report you can keep and share with your team. It opens in a browser, even offline.</p>
            </div>
            <dl>
              <div>
                <dt>Executive summary</dt>
                <dd>See where spend is going and which findings need attention first.</dd>
              </div>
              <div>
                <dt>Evidence by campaign and market</dt>
                <dd>Explore the search terms, settings or conversion data behind each finding, with any gaps flagged.</dd>
              </div>
              <div>
                <dt>Prioritised recommendations</dt>
                <dd>See what to change and how your paid media team can check that each fix worked.</dd>
              </div>
            </dl>
          </section>
        </div>
      </section>

      <section className="work section-space" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-heading split-heading">
            <h2 id="work-title">Audit examples<span className="lime-period">.</span></h2>
            <p>One full report and two short examples. All brands and data are fictional.</p>
          </div>
          <ExampleWork />
        </div>
      </section>

      <section className="process light-section section-space" id="process" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="process-title">How it works<span className="green-period">.</span></h2>
          </div>
          <ol className="process-grid">
            {PROCESS.map((step, i) => <li className="process-step" key={step.title}><div className="process-icon"><ProcessIcon i={i} /></div><h3>{step.title}</h3><p>{step.copy}</p></li>)}
          </ol>
          <aside className="agency-panel" aria-label="Support for agencies">
            <div className="agency-text">
              <h3>White-label audits<span className="lime-period">.</span></h3>
              <p>We audit your client’s account. You present the report under your own branding.</p>
              <a className="button button-outline" href={AGENCY_AUDIT_URL}>See agency audits</a>
            </div>
            <div className="agency-art" aria-hidden="true">
              <div className="orbit-system"><i /><i /><i /><i /><span /></div>
            </div>
          </aside>
          <div className="faq-layout" id="faq">
            <h2>FAQs<span className="green-period">.</span></h2>
            <div className="faq-list">
              {FAQ.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true" /></summary><p>{item.answer}</p></details>)}
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
}
