export const newsPath = "/news";
export const octoberArchivePublished = "2026-12-03";
export const newsAuthors = ["Sam", "Nic"] as const;

type Story = {
  slug: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  change: string[];
  sections: { heading: string; paragraphs: string[] }[];
  auditNote?: string;
  takeaway: string;
  sources: { name: string; href: string }[];
};

export const paidSearchNews: Story[] = [
  {
    slug: "google-ai-mode-ads-uk-rollout",
    date: "2026-10-28",
    category: "Google Search",
    title: "Google AI Mode ads: what the October rollout meant for UK advertisers",
    summary: "Google expanded AI Mode ads to ten markets and named the UK as a planned next market. Here’s what the announcement did and didn’t establish.",
    change: [
      "On 28 October, Google said it was expanding ads in AI Mode across ten markets, including Australia, Canada and India. The UK, Brazil and Mexico were named in the plan for additional expansion in Q4. The same announcement described ads in follow-up queries as a US launch.",
      "Those are distinct announcements. October’s list did not confirm that ads were already live in UK AI Mode, and the US follow-up rollout did not establish UK availability. This briefing describes what Google announced in October, not the current status of the rollout.",
    ],
    sections: [
      {
        heading: "Which campaigns can show?",
        paragraphs: [
          "Google’s documentation says existing Search, Shopping and Performance Max campaigns can be eligible for AI Mode ads. Text and Shopping ads can appear there, and eligibility doesn’t mean every campaign will show. AI Mode is also not the same placement as an AI Overview on a conventional results page, even though Google covers both in the same guidance.",
          "The match matters. Google says exact- and phrase-match Search keywords can be eligible when the query shows direct commercial intent. For broader questions, some campaign setups can match against the meaning of the query and the AI answer. In practice, a search for a specific product and a conversation about how to choose one can both lead to an ad, but they aren’t the same buying moment.",
        ],
      },
      {
        heading: "What UK advertisers can infer from reporting",
        paragraphs: [
          "Google says activity from these placements is included in existing campaign reporting for eligible campaigns. That’s useful for understanding total performance, but a rise in blended clicks or conversions does not on its own tell you what AI Mode contributed.",
          "For example, someone comparing wedding venues may arrive knowing the capacity and location they want but still be below the minimum spend. A more detailed query doesn’t automatically mean a better enquiry. For UK teams, it’s more useful to agree what counts as a good lead now than to draw conclusions about a placement from a change in blended traffic.",
        ],
      },
    ],
    takeaway: "Record what good traffic looks like before the mix changes. Treat the promised expansion as a reason to get measurement ready, not as proof you need to spend more.",
    sources: [
      { name: "Google: October AI Mode ads announcement", href: "https://blog.google/intl/en-africa/products/ads-in-ai-mode-expand-to-new-markets/" },
      { name: "Google Ads Help: ad formats, matching and reporting", href: "https://support.google.com/google-ads/answer/18826097?hl=en-GB" },
      { name: "Search Engine Land: October rollout coverage", href: "https://searchengineland.com/google-expands-ads-in-ai-mode-to-10-new-markets-with-uk-and-brazil-next-499644" },
    ],
  },
  {
    slug: "google-ads-new-customer-value-multipliers",
    date: "2026-10-22",
    category: "Bidding & measurement",
    title: "Google Ads new customer value multipliers: bidding value isn’t revenue",
    summary: "Google added an alternative to flat customer-value uplifts. The decision is how much more a first order is worth, not how much you want reported value to rise.",
    change: [
      "In October, Google announced it was rolling out percentage multipliers for customer lifecycle bidding in Search, Shopping, Performance Max and Demand Gen. Rather than adding the same fixed amount to every qualifying conversion, the percentage approach makes the uplift scale with order value.",
      "Say a first order is worth £150 and you use a 1.2× multiplier. That order can be treated as £180 for bidding. The checkout still took £150. The extra £30 represents what you’ve told Google to value about the customer, not additional revenue the business has earned. It also doesn’t mean Google simply raises the bid by 20%.",
    ],
    sections: [
      {
        heading: "A percentage and a fixed uplift work differently",
        paragraphs: [
          "A fixed £30 uplift would turn a £50 order into £80 for bidding and a £200 order into £230. A 20% uplift instead values those orders at £60 and £240. Neither setting changes what the customer paid. They differ in how much importance the bidding model gives to a small first order compared with a large one.",
          "The percentage approach makes more sense if higher-value first baskets are a reliable indicator of more valuable customers. If the first purchase tends to be a starter product and the profit comes from repeat orders, a small basket may be more valuable than it looks. A bigger opening basket might also contain heavily discounted or low-margin products.",
        ],
      },
      {
        heading: "Who should consider it?",
        paragraphs: [
          "This is most relevant to advertisers already bidding towards purchase value and able to identify new customers with reasonable confidence. An online retailer with reliable order history has a better basis for using a multiplier than a business whose customers check out as guests and can’t reliably be matched to past orders.",
          "When judging the impact, keep the values separate: the amount you billed, the amount left after refunds and the value you fed into bidding. A change can be worth keeping if it wins more profitable customers, but a higher in-platform value on its own doesn’t show that happened.",
        ],
      },
    ],
    auditNote: "Relevant if you bid towards new customers. Where order data is in scope, we’d check whether first-time buyers and actual sales can be verified.",
    takeaway: "Keep the value used for bidding separate from actual sales in reporting. If the case for extra value isn’t backed by customer data, a bigger number won’t fix it.",
    sources: [
      { name: "Google: October customer lifecycle updates", href: "https://business.google.com/us/accelerate/resources/articles/three-updates-to-customer-lifecycle-goals-to-help-you-win-the-holiday-season/" },
      { name: "Google Ads Help: customer lifecycle goals", href: "https://support.google.com/google-ads/answer/12080169?hl=en-GB" },
      { name: "Search Engine Journal: October lifecycle coverage", href: "https://www.searchenginejournal.com/google-ads-expands-customer-lifecycle-goals-in-search-and-shopping/594458/" },
    ],
  },
  {
    slug: "google-ads-search-partners-budget-controls",
    date: "2026-10-14",
    category: "Budget & targeting",
    title: "Google Ads Search Partners budget controls: when is a cap useful?",
    summary: "Google added a way to prioritise some networks and cap the intended budget share of lower-priority ones. That gives Search advertisers a middle option.",
    change: [
      "Google announced channel prioritisation and budget allocation on 14 October. In eligible Search campaigns, advertisers can assign different priorities to Google Search, Search Partners and the Google Display Network. A lower-priority channel can have a maximum share of the daily budget, which Google aims to respect on a best-effort basis.",
      "A cap isn’t a guaranteed amount of spend or a strict daily ceiling. If there isn’t enough suitable inventory for the campaign’s bidding target, the lower-priority network may receive less. Google said the controls would roll out progressively.",
    ],
    sections: [
      {
        heading: "What does a 10% cap actually mean?",
        paragraphs: [
          "A 10% allocation on a campaign with a £200 average daily budget tells Google to aim for no more than £20 a day on that low-priority network. It’s 10% of the budget you set, not 10% of what the campaign happened to spend. Unused allowance doesn’t roll over, and Google says spend can occasionally exceed the intended allocation.",
          "Priority and allocation also do different jobs. Priority tells Google which inventory to fund first. Google says priority by itself generally won’t change spending for a campaign already meeting a target CPA or target ROAS without being constrained by budget. A low-priority allocation can still apply in that situation.",
        ],
      },
      {
        heading: "Who should pay closest attention?",
        paragraphs: [
          "Advertisers using Display Expansion on Search have a separate reason to look. Google says those campaigns will move to the new controls from February 2027. For advertisers who want to retain behaviour close to their existing setup, its guidance points to low priority with a 50% allocation for Display. That is migration guidance, not a recommended Search Partners cap.",
          "For a Search Partners test, the better question is whether the additional traffic brings in outcomes worth the cost. If 20 cheap enquiries yield only one opportunity, beating the account’s headline CPA may not matter. Give enquiries enough time to qualify before treating a difference in the numbers as a difference in value.",
        ],
      },
    ],
    auditNote: "Relevant if a network is using a meaningful share of spend. We’d look at its results separately where the reporting supports it.",
    takeaway: "Use a cap to control exposure while you learn. Use qualified leads or confirmed sales, where available, to decide whether the network has earned the budget.",
    sources: [
      { name: "Google: channel prioritisation announcement", href: "https://blog.google/products/ads-commerce/channel-prioritization-budget-allocation/" },
      { name: "Google Ads Help: how budget allocations work", href: "https://support.google.com/google-ads/answer/18385152?hl=en-GB" },
      { name: "Search Engine Journal: October budget-controls coverage", href: "https://www.searchenginejournal.com/google-ads-introduces-channel-prioritization-and-budget-allocation/592833/" },
    ],
  },
  {
    slug: "google-ads-conversion-lift-search",
    date: "2026-10-07",
    category: "Measurement",
    title: "Google Ads Conversion Lift for Search: when does a test make sense?",
    summary: "Google opened up self-serve Conversion Lift for eligible Search and Performance Max advertisers. It answers a different question from attributed CPA.",
    change: [
      "On 7 October, Search Engine Land reported that eligible Search and Performance Max advertisers could set up user-based Conversion Lift studies in Google Ads. Google’s guidance sets out campaign and study requirements, so the option is not available or suitable for every account.",
      "Normal campaign reporting assigns credit for a conversion. A lift study compares a group that can see ads with a group held back from seeing them to estimate how many additional conversions the advertising caused. That distinction matters when customers already know the brand and may have bought anyway.",
    ],
    sections: [
      {
        heading: "What the holdout tells you",
        paragraphs: [
          "Take a retailer bidding on its own brand name. Some people who click the ad would have found the store anyway. Others might go to a competitor or put off the purchase without it. Attributed conversions put both kinds of shopper in the same bucket; a holdout gives you a way to estimate the difference.",
          "Imagine two equal-sized groups. If 120 people buy in the group eligible to see the ads and 100 buy in the holdout, the observed difference is 20 purchases, not 120. That’s a simplified example, not a result: a real study also needs to tell you how certain you can be that the difference isn’t just chance.",
        ],
      },
      {
        heading: "When is a study worth running?",
        paragraphs: [
          "Start with a decision you could act on. A useful question is whether a campaign needs its current budget to generate purchases that otherwise wouldn’t happen. Measuring all Search activity together can produce an answer that’s difficult to apply if the budget decision is about one specific campaign or a group of brand terms.",
          "Google’s guidance flags campaign eligibility, study duration, budget and the outcomes being measured as factors in feasibility. If the meaningful outcome happens rarely, such as a signed contract, there may not be enough evidence within the study period. Switching to a more frequent outcome, like a form submit, can make a study easier to run but changes the question it answers.",
        ],
      },
    ],
    auditNote: "Relevant when there’s a budget decision to make and enough reliable conversions to test it. An audit isn’t a lift study.",
    takeaway: "Use attribution to understand who gets credit. Use a well-designed lift study to estimate what wouldn’t have happened otherwise.",
    sources: [
      { name: "Google Ads Help: setting up a user-based Conversion Lift study", href: "https://support.google.com/google-ads/answer/12005564?hl=en-GB" },
      { name: "Search Engine Land: 7 October Conversion Lift coverage", href: "https://searchengineland.com/google-opens-conversion-lift-to-search-and-performance-max-494195" },
    ],
  },
  {
    slug: "google-ads-business-name-domain-policy",
    date: "2026-10-01",
    category: "Ads policy",
    title: "Google Ads business name policy: when your brand and domain differ",
    summary: "Google clarified when a business name asset can differ from the destination domain. The exception is for qualifying direct sellers, not intermediaries.",
    change: [
      "Google’s 1 October policy notice described a limited exception for ads where the business name and destination domain don’t match. The advertiser’s name must be recognisable and meet Google’s rules, the advertiser needs a verified direct relationship with the domain owner, and its products or services must be offered directly on the destination.",
      "This isn’t a general right to use a third party’s brand name. Independent booking intermediaries, affiliates and resellers are among those excluded from the provision. A separate domain is not, on its own, enough to qualify or guarantee approval.",
    ],
    sections: [
      {
        heading: "Direct sellers and intermediaries are treated differently",
        paragraphs: [
          "Think of a venue selling tours that it runs itself. A customer may see the venue’s brand on the ad and buy on a separate domain the venue uses for its own bookings. A different domain does not necessarily mean a different seller. What matters is the relationship between the advertiser, the destination and the offer.",
          "Compare that with an independent ticket marketplace selling places at the same venue. Even if it sells valid tickets, this exception doesn’t give it the right to use the venue’s standalone name as its own business name. The distinction is about the advertiser’s identity, not whether the product in the ad is genuine.",
        ],
      },
      {
        heading: "What the update doesn’t change",
        paragraphs: [
          "The exception doesn’t remove Google’s wider business-name requirements. Advertiser verification and brand verification still matter where applicable. Google also says the name must be recognisable and not misleading, so this isn’t permission to use whichever trading name is most likely to get clicks.",
          "If a business name asset is disapproved, follow the actual ad destination rather than relying on a domain written in a brief. Redirects, separate booking sites and shared checkout providers can make it unclear who’s offering the service. A policy review is easier to reason through when you can identify the business the customer is dealing with at each point.",
        ],
      },
    ],
    auditNote: "Relevant for accounts with business-name disapprovals or separate booking domains. We can flag the mismatch, not promise approval.",
    takeaway: "Check the advertiser identity and the booking or checkout journey together. Changing the visible name alone may not solve a policy issue.",
    sources: [
      { name: "Google Ads policy: October editorial update", href: "https://support.google.com/adspolicy/answer/18287059?hl=en-GB" },
      { name: "Google Ads policy: business name requirements", href: "https://support.google.com/adspolicy/answer/14847993?hl=en-GB" },
      { name: "Search Engine Land: October business-name coverage", href: "https://searchengineland.com/google-ads-loosens-business-name-rules-for-some-advertisers-493238" },
    ],
  },
];

export function newsDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
