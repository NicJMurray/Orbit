export const SITE_ORIGIN = "https://aubit.njmurray.com";

export const ABOUT_URL = "/about";
export const AGENCY_AUDIT_URL = "/white-label-google-ads-audit";
export const AUDIT_CHECKLIST_URL = "/google-ads-audit-checklist";
export const AUDIT_REPORT_URL = "/interactive-ppc-audit-report";
export const AUDIT_EXAMPLE_URL = "/google-ads-audit-example";
export const AUDIT_URL = "/examples/alder-and-vale";
export const AUDIT_PRESENT_URL = AUDIT_URL + "?mode=present";
export const AUDIT_DOWNLOAD_URL = "/aubit-sample-audit.html";

export const AUDIT_PILLARS = [
  {
    id: "structure",
    title: "Campaigns & spend",
    description: "Review campaign structure, budgets and bidding. Compare brand and non-brand performance.",
  },
  {
    id: "query",
    title: "Search terms, ads & landing pages",
    description: "Find irrelevant searches, keyword conflicts and mismatches between ads and landing pages.",
  },
  {
    id: "signal",
    title: "Conversion tracking",
    description: "Check which actions count as conversions and whether bidding uses the right signals.",
  },
] as const;

export const ALDER_CASE = {
  id: "alder",
  name: "Alder & Vale",
  sector: "Home & lighting",
  category: "Ecommerce",
  image: "/work/alder-and-vale.webp",
  imageAlt: "A dark green table lamp on a stone plinth",
  headline: "Brand searches hid weaker returns",
  summary: "The audit split brand and non-brand returns by market before recommending where to test more spend.",
  brief: "A direct-to-consumer lighting retailer wants to know which markets are ready for more Search investment.",
  finding: "Branded demand lifted the headline return while two purchase actions could steer bidding in the US. A shared negative also blocked an important UK product term.",
  action: "Verify one primary purchase action, fix the negative at the narrowest scope and compare non-brand returns before moving budget.",
  openDemo: true,
} as const;

export const CASES = [
  ALDER_CASE,
  {
    id: "fellmark",
    name: "Fellmark Athletics",
    sector: "Performance apparel",
    category: "Sports",
    image: "/work/fellmark.webp",
    imageAlt: "A runner crossing a rocky ridgeline in mist",
    headline: "Advice searches used the product budget",
    summary: "People looking for training advice and race entries competed for budget with shoppers.",
    brief: "A running apparel brand needs to decide which campaigns should support a product launch.",
    finding: "Training and race-entry searches shared a budget with product searches. An old seasonal ad was still eligible.",
    action: "Separate shopping searches, review negative keywords and update the ad. Compare sales by search intent.",
    openDemo: false,
  },
  {
    id: "morrowline",
    name: "Morrowline Motors",
    sector: "Electric vehicles",
    category: "Automotive",
    image: "/work/morrowline.webp",
    imageAlt: "A graphite electric car on an empty track at dusk",
    headline: "Downloads counted the same as test drives",
    summary: "Bidding treated brochure downloads and test-drive bookings as equivalent conversions.",
    brief: "A car brand wants to know which campaigns generate qualified enquiries.",
    finding: "Google Ads used downloads and test-drive bookings for the same bidding goal.",
    action: "Verify bookings in the CRM. Use qualified enquiries for bidding and keep downloads for reporting.",
    openDemo: false,
  },
] as const;

export const FAQ = [
  {
    question: "What’s included in a Google Ads audit?",
    answer: "We review your Google Search campaigns, including campaign structure, budgets and bidding, search terms, ads, landing pages and conversion tracking.",
  },
  {
    question: "What will I receive after the audit?",
    answer: "You get one interactive HTML report with an executive summary, an action plan and charts you can explore by campaign and market. You can share it, open it offline and use Present mode to walk through the key findings.",
  },
  {
    question: "Will you make changes in our account?",
    answer: "The audit is a one-off review. Your team decides which recommendations to implement.",
  },
  {
    question: "What account access do you need?",
    answer: "We can use read-only access to your Google Ads account or work from exports we agree with you before starting.",
  },
  {
    question: "How long does a Google Ads audit take?",
    answer: "A standard audit takes about a week once we’ve agreed the scope and have read-only access or the agreed exports.",
  },
  {
    question: "What affects the price?",
    answer: "We quote based on the number of accounts and markets, and how much analysis the brief requires.",
  },
  {
    question: "Do you offer white-label Google Ads audits?",
    answer: "Yes. Your agency can share the report and use Present mode under its own branding. You stay the client’s point of contact.",
  },
] as const;
