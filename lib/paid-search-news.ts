export const newsPath = "/news";
export const newsAuthors = ["Sam", "Nic"] as const;

type Story = {
  slug: string;
  date: string;
  publishedDate: string;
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
    "slug": "google-ads-lead-form-assets-search-eligibility",
    "date": "2026-12-29",
    "publishedDate": "2027-01-01",
    "category": "Google Ads Search",
    "title": "Google Ads clarifies when Search ad headlines open lead forms",
    "summary": "Google has expanded its lead form documentation, including eligibility and the role of conversion goals. A cheaper form submission is only useful if it becomes a worthwhile enquiry.",
    "change": [
      "On 29 December, Search Engine Roundtable reported expanded Google Ads guidance on lead form assets and a new guide to using them with responsive search ads. The practical distinction is between an optional form attached to a Search ad and a format in which clicking the headline opens Google's own form instead of the advertiser's website.",
      "The updated guidance gives the latter format additional eligibility conditions, including more than US$1,000 in account spend or more than US$15,000 across accounts, advertiser verification, suitable responsive search ads and conversion-focused bidding. The existing policy page also retains a higher total-spend route alongside the lower-spend eligibility provision. These are documented conditions, not a guarantee of access or a new charge for every lead form. The reporting date is not a confirmed rollout date."
    ],
    "sections": [
      {
        "heading": "Decide where the enquiry should begin",
        "paragraphs": [
          "According to Google's expanded guide, an eligible campaign optimising solely for its Google-hosted form submission goal uses the headline-to-form experience when the ad serves. A campaign that also optimises for other conversions can use a button, extension or the direct form format, subject to eligibility and Google's auction decisions. Where the form appears as a button or extension, the headline can still take the customer to the advertiser's site.",
          "Don't remove an existing website enquiry or phone-call goal just to force the new format. A business selling fitted office furniture may need prospects to see its portfolio, delivery areas and project sizes before asking for a quote. For that business, a short form in the ad has a different job from the landing page, especially for complicated or expensive purchases."
        ]
      },
      {
        "heading": "Make the qualification meaningful",
        "paragraphs": [
          "Google's guidance also describes phone verification, custom questions, qualifying responses and conditional answers. The point of these controls is to capture useful information without turning a simple enquiry into an application form. For a fictional UK office furniture supplier, a postcode and approximate number of desks might distinguish a viable installation from an enquiry outside the service area. Asking for an entire floor plan at this stage could be unnecessary friction.",
          "Check the advertiser's eligibility and privacy policy before testing; the spend amounts are in US dollars, not monthly sterling budget targets. Google describes a good compliance record and eligible business sector as general requirements. Do not increase spend simply to qualify for a different ad format."
        ]
      },
      {
        "heading": "Judge it on qualified opportunities, not form fills",
        "paragraphs": [
          "Suppose the supplier spends £600 in a representative period and receives 30 website enquiries, of which 12 qualify for a sales conversation. That is £20 per enquiry and £50 per qualified opportunity. A hosted-form test might bring 60 submissions for £600 but only eight qualified prospects. The reported cost per lead would halve to £10 while the cost of a qualified opportunity rises to £75. These are illustrative numbers, not expected results.",
          "Use a defined test budget, distinguish Google-hosted submissions from site enquiries in the reporting, and confirm that leads reach the sales team promptly. Google offers delivery through downloads, email notifications and integrations; make sure the relevant delivery process works before judging the traffic. Compare accepted leads, sales opportunities and eventual revenue over a consistent conversion window, taking duplicates and invalid enquiries out of the comparison."
        ]
      }
    ],
    "takeaway": "Check which lead form experience your Search campaign is eligible to serve, and keep the conversion goal aligned to the business outcome. Try a hosted form only if it can collect enough information for the next step and you can measure the quality of the resulting enquiries.",
    "sources": [
      {
        "name": "Google Ads Help: lead forms in responsive search ads and campaigns (expanded guidance)",
        "href": "https://support.google.com/google-ads/answer/17079814?hl=en"
      },
      {
        "name": "Google Ads Help: lead form assets and lead delivery",
        "href": "https://support.google.com/google-ads/answer/9423234?hl=en-GB"
      },
      {
        "name": "Google Ads policies: lead form requirements",
        "href": "https://support.google.com/adspolicy/answer/9472930?hl=en-GB"
      },
      {
        "name": "Google Ads Help: creating and managing lead form assets",
        "href": "https://support.google.com/google-ads/answer/16726130?hl=en-GB"
      },
      {
        "name": "Search Engine Roundtable: 29 December reporting",
        "href": "https://www.seroundtable.com/google-ads-lead-form-assets-doc-42802.html"
      }
    ]
  },
  {
    "slug": "google-ads-dynamic-callouts-as-headlines",
    "date": "2026-12-23",
    "publishedDate": "2026-12-28",
    "category": "Google Ads Search",
    "title": "Google Ads dynamic callouts can now appear as Search ad headlines",
    "summary": "Google’s updated Search ad guidance allows website-derived callouts to occupy headline positions. Advertisers should check the messages Google generates, especially where prices, offers or eligibility vary.",
    "change": [
      "On 23 December, Search Engine Journal highlighted changes to Google's dynamic callout documentation. Google's broader asset flexibility guidance dates the change to November 2026: a callout, site name or domain can be used in a headline slot. Across the headline positions, at most one such additional asset can appear at a time. Google may instead place that asset at the start of the description when it predicts a better result.",
      "That is a change in how assets can be presented, not an announcement that every Search ad will now use a dynamic headline. Dynamic callouts are generated from website content and can appear in addition to, or instead of, callouts you have written. This matters because a message previously treated as supporting copy can become one of the most prominent parts of the ad."
    ],
    "sections": [
      {
        "heading": "The risk is not just the copy you wrote",
        "paragraphs": [
          "Think of a fictional furniture retailer running separate Search campaigns for sofas and dining tables. During December it offered free delivery on selected sofas, but the promotion has ended. If the old offer is still described on its website, a generated callout promoting free delivery could give a customer the wrong expectation if it is selected. A headline makes that mismatch especially noticeable. The first fix is to correct the underlying page and review the generated asset, not simply rewrite the responsive search ad.",
          "This is worth checking for January sale launches too. Terms such as a minimum spend, regional restrictions or products excluded from a promotion need to be accurate wherever customers encounter them. Review account-level assets as well as the copy attached to individual ad groups. Dynamic callouts and campaign-level text customisation are separate controls, even though both can introduce Google-generated wording."
        ]
      },
      {
        "heading": "Choose the smallest control that solves the problem",
        "paragraphs": [
          "In Google Ads, open Assets, choose Callout and filter the creator to Google AI to find generated callouts. Pause an unsuitable asset if the message might become useful again, or remove it if it should not return. Google does not allow individual dynamic callouts to be edited; you can create a separate manual callout instead. If generated callouts are consistently unsuitable, the account-level automated asset settings allow the type to be disabled.",
          "For ads where the headline wording must remain controlled, Google also documents pinning manual assets to all three headline positions to prevent a callout taking one of those slots. That limits the possible ad combinations, so reserve it for a real brand or compliance requirement rather than applying it to every campaign by default. A dynamic callout opt-out does not remove manually created callouts from headline eligibility."
        ]
      },
      {
        "heading": "Measure against useful traffic, not just more clicks",
        "paragraphs": [
          "Use asset reporting and the responsive search ad combinations report to establish what messages have actually been shown, where the available reporting allows. The fact that an asset appears in ads with a higher conversion rate does not prove it caused the improvement; Google selects combinations for different searches and circumstances.",
          "For example, if a retailer spends £500 and gets 200 clicks with ten sales, its cost per sale is £50. If more prominent promotional copy brings 250 clicks for the same spend but only eight sales, the cost per sale rises to £62.50. That hypothetical result is a reason to investigate the promise and the traffic, not a forecast of how dynamic callouts will perform. Compare like-for-like campaign results with conversion delay and January demand in mind."
        ]
      }
    ],
    "takeaway": "Check automatically generated callouts alongside your manually approved copy. Fix misleading messages at source and use asset-level controls first; pin or disable more broadly only where the advertiser genuinely needs that level of control.",
    "sources": [
      {
        "name": "Google Ads Help: increased asset flexibility (November 2026 update)",
        "href": "https://support.google.com/google-ads/answer/15967262"
      },
      {
        "name": "Google Ads Help: dynamic callouts and controls",
        "href": "https://support.google.com/google-ads/answer/6292940?hl=en-GB"
      },
      {
        "name": "Google Ads Help: manual callout assets",
        "href": "https://support.google.com/google-ads/answer/6079510?hl=en-GB"
      },
      {
        "name": "Google Ads Help: text customisation frequently asked questions",
        "href": "https://support.google.com/google-ads/answer/16740321?hl=en-GB"
      },
      {
        "name": "Google Ads Help: responsive search ad combinations report",
        "href": "https://support.google.com/google-ads/answer/11894820?hl=en-GB"
      },
      {
        "name": "Search Engine Journal: 23 December reporting on dynamic callout headlines",
        "href": "https://www.searchenginejournal.com/dynamic-callouts-can-now-run-as-google-ads-headlines/602821/"
      }
    ]
  },
  {
    "slug": "google-ads-smart-campaigns-performance-max",
    "date": "2026-12-23",
    "publishedDate": "2026-12-25",
    "category": "Google Ads campaign types",
    "title": "Google Ads directs new Smart campaigns to Performance Max",
    "summary": "Google’s updated guidance sends new Smart campaign advertisers to Performance Max. Existing Smart campaigns can still be managed, and keyword-led Search remains an option worth considering.",
    "change": [
      "On 23 December, Search Engine Land reported that Google had revised the Help pages for Smart campaigns. The documentation now sends advertisers starting a new campaign to Performance Max, while retaining the instructions for managing existing Smart campaigns. Google has not given a shutdown date in this guidance. The reporting date is not a confirmed deadline or a universal account rollout date.",
      "Google had already announced that creating Smart campaigns through its Ads API would end on 23 September 2026. The December change makes the direction clearer to advertisers using the Help Centre, rather than announcing a brand-new API restriction."
    ],
    "sections": [
      {
        "heading": "Choose the campaign for the job, not the setup wizard",
        "paragraphs": [
          "Smart campaigns already offered automated delivery beyond Search, so this isn't a move from Search-only advertising to multiple channels. Performance Max uses your conversion objectives, creative assets and other inputs to allocate spend across Google inventory. That is useful when the business genuinely wants reach across formats, but it changes the questions you need to ask about performance.",
          "Take a fictional locksmith covering three London boroughs. Most of its useful enquiries come from people who need an emergency callout. Compare a keyword-led Search campaign, with relevant terms, location settings and search exclusions, against the case for expanding across channels with Performance Max. Google still documents Search as an available campaign type. If the goal-guided setup only offers Performance Max, Google suggests choosing the option to create a campaign without goal guidance to see available formats."
        ]
      },
      {
        "heading": "Don't confuse a cheap enquiry with a customer",
        "paragraphs": [
          "Imagine the locksmith's existing Smart campaign records 40 calls from £400 of spend, but only ten turn into jobs. The cost per call is £10, while the cost per actual job is £40. A replacement campaign that generates cheaper calls could make the business worse off if more are for jobs outside the coverage area or for services it doesn't offer.",
          "Before starting a test, record the existing campaign's spend, useful enquiries and completed jobs over a representative period. Check what the new campaign is actually optimising for, whether calls from relevant locations are measured reliably, and whether your business can connect them to booked work. Keep the definition of a useful enquiry consistent between campaigns."
        ]
      },
      {
        "heading": "Keep the existing campaign until there is a reason to change it",
        "paragraphs": [
          "There is no need to switch off a working Smart campaign on the strength of a documentation notice. If you want to evaluate an alternative, allocate a defined test budget without accidentally doubling your overall spend. Allow for conversion delay and seasonal demand, and judge the result against the old campaign's business outcomes rather than a promising first few days of platform reporting."
        ]
      }
    ],
    "takeaway": "Existing Smart campaigns are not being shut down on an announced date. For a new campaign, choose between keyword-led Search and Performance Max based on the demand you need to capture, the assets you have and the outcome you can actually measure.",
    "sources": [
      {
        "name": "Google Ads Help: updated Smart campaign guidance",
        "href": "https://support.google.com/google-ads/answer/7459237?hl=en_topic"
      },
      {
        "name": "Google Ads Developer Blog: September Smart campaign API change",
        "href": "https://ads-developers.googleblog.com/2026/06/changes-to-support-for-smart-campaigns.html"
      },
      {
        "name": "Google Ads Help: choosing the right campaign type",
        "href": "https://support.google.com/google-ads/answer/2567043?hl=en-GB"
      },
      {
        "name": "Google Ads Help: creating Performance Max campaigns",
        "href": "https://support.google.com/google-ads/answer/10724896?hl=en-GB"
      },
      {
        "name": "Search Engine Land: 23 December reporting",
        "href": "https://searchengineland.com/google-ads-replaces-smart-campaigns-with-performance-max-for-new-campaigns-504952"
      }
    ]
  },
  {
    "slug": "google-merchant-center-uk-energy-labels",
    "date": "2026-12-14",
    "publishedDate": "2026-12-21",
    "category": "Google Shopping",
    "title": "Google Merchant Center adds UK energy label fields for checkout",
    "summary": "Google has documented how to supply a UK energy label and product sheet for eligible checkout flows. For Shopping advertisers, the first job is checking the product feed, not changing bids.",
    "change": [
      "A 14 December change to Google’s Merchant Center product data specification, spotted by The PPC Times and reported by PPC News Feed on 18 December, adds UK energy label values to the certification attribute. Google’s separate UK guide explains how eligible products can show the label and product information sheet before purchase in a Universal Commerce Protocol (UCP) checkout flow.",
      "This is a documentation change, not an announcement that checkout on Google is live for all UK retailers. Google’s published checkout overview still lists the US, Canada and Australia for participating merchants and partners, not the UK. The new label and document links are described for eligible checkout flows; they aren’t a blanket new requirement for every UK Shopping campaign."
    ],
    "sections": [
      {
        "heading": "An energy grade doesn’t replace the product documents",
        "paragraphs": [
          "If you sell energy-labelled appliances, the UK guide distinguishes the grade from two pieces of evidence: the image showing both the Great Britain and EU labels side by side, for the relevant markets, and an English product information sheet for that exact model. In an eligible flow, being able to supply the grade doesn’t remove the need for those links.",
          "Google describes three ways to supply the grade: in the certification value, through legacy energy-class fields, or by relying on an existing EU EPREL entry if the grades match. The matching-grade exception is about the grade only. Don’t read it as permission to reuse the EU label in place of the two-label image."
        ]
      },
      {
        "heading": "Test the model, not just the feed field",
        "paragraphs": [
          "Take a fictional retailer selling two nearly identical washing machines, one rated A and the other B. A shared document URL from the supplier might open perfectly and still describe the wrong machine. Pick one product ID for each model and trace it from the supplier’s GTIN and model number to the label image and the information sheet. Check the rating in all three places before mapping the rest of the range.",
          "Then test a small group in Merchant Center. Confirm Google has processed the intended fields for the intended item and check for item-level issues. If the account actually has eligible checkout enabled, separately verify what a shopper can see before buying. A valid link in an exported spreadsheet is not proof that the right document appears to the customer."
        ]
      },
      {
        "heading": "Keep a checkout change separate from a Shopping performance change",
        "paragraphs": [
          "Don’t move bids or replace every legacy field because a Help page changed. If affected items lose Shopping traffic, check whether those products are still eligible for ads, in stock and showing the correct price. Compare them with unaffected products before blaming the certification update. Feed preparation and diagnosing lost ad delivery are two different jobs."
        ]
      }
    ],
    "takeaway": "Start with one high-volume product family. Match each label and product sheet to the exact model, check the processed feed, and verify checkout eligibility before treating this as a live UK rollout.",
    "sources": [
      {
        "name": "Google Merchant Center: UK energy labelling guidance for eligible checkout",
        "href": "https://support.google.com/merchants/answer/18864414"
      },
      {
        "name": "Google Merchant Center: product data specification",
        "href": "https://support.google.com/merchants/answer/7052112?hl=en-GB"
      },
      {
        "name": "Google Merchant Center: checkout availability and eligibility",
        "href": "https://support.google.com/merchants/answer/16837055?hl=en"
      },
      {
        "name": "The PPC Times: 14 December specification change",
        "href": "https://ppctimes.com/news/merchant-center-uk-energy-label-certification"
      },
      {
        "name": "PPC News Feed: 18 December coverage",
        "href": "https://ppcnewsfeed.com/ppc-news/2026-12/uk-energy-labels-added-to-merchant-center-certification/"
      }
    ]
  },
  {
    "slug": "google-ads-ai-max-final-url-expansion-tracking",
    "date": "2026-12-15",
    "publishedDate": "2026-12-18",
    "category": "Google Search measurement",
    "title": "Google Ads AI Max: test tracking when the landing page changes",
    "summary": "Google is making it easier to see where AI Max sends clicks. Check that an expanded destination loads, retains the tracking data you expect and records the right conversion before judging its performance.",
    "change": [
      "Google’s ads liaison, Ginny Marvin, announced four AI Max workflow changes this week, first reported on 15 December. Two matter if you use Final URL expansion: links in the Search terms and Asset reports are opening directly to the live destinations, and a new banner recommends the Final URL suffix rather than a tracking template when URL expansion or page feeds are enabled.",
      "These changes are rolling out. Don’t assume every account already has the banner or updated links. Final URL expansion can send someone to a different page on your site from the one you entered in the ad. Seeing that page open from a report tells you it loads from the report. It doesn’t tell you whether the ad click was tracked."
    ],
    "sections": [
      {
        "heading": "Test one fixed URL and one expanded URL",
        "paragraphs": [
          "Take a fictional UK running shop. Its ad normally points to /running-shoes, but AI Max picks /trail-shoes for a more specific query. That can be a better destination. Check both pages so you can tell whether a problem affects only the expanded path or the whole account.",
          "First, check that the expanded page loads and answers the query. Next, verify that the identifiers your measurement setup relies on survive any redirects. Finally, run a controlled test with your tracking owner to check that the purchase or enquiry is recorded once and lands in the expected reporting source. A page can pass the first test and fail the other two. Don’t click your own live ads or count test orders as real sales."
        ]
      },
      {
        "heading": "Read the banner before you replace the template",
        "paragraphs": [
          "A suffix adds parameters to the landing-page URL. A tracking template can also do a job for a separate click-measurement provider. Before switching, check what the effective template does and where it’s set. A campaign-level change can miss a more specific override, and moving parameters doesn’t replace a vendor’s tracking call.",
          "Google warns that incompatible templates can cause expanded pages to return a 404. If you need to keep a template, check it against Google’s dynamic-URL guidance and confirm compatibility with your tracking provider. Use the Google Ads Test button to check how the URL is assembled, then verify the conversion separately. A successful URL test isn’t proof of attribution."
        ]
      },
      {
        "heading": "Fix the measurement gap before you move budget",
        "paragraphs": [
          "If the trail page is getting visits but seems to produce no sales, check where the evidence stops. If test purchases show up in the order system but not in the intended reporting source, you have a measurement problem to resolve before judging the page. If both paths measure correctly, compare actual sales or qualified enquiries and give them time to come through. A report link can help you find the issue; it can’t tell you whether URL expansion caused a lift."
        ]
      }
    ],
    "takeaway": "Pick one expanded URL and prove three things in order: the page works, the tracking survives and the right conversion is recorded. Then decide whether the destination is earning its spend.",
    "sources": [
      {
        "name": "Ginny Marvin, Google Ads liaison: AI Max workflow announcement",
        "href": "https://www.linkedin.com/posts/ginnymarvin_googleads-ppc-aimax-share-7538649645636493314-ngh2/"
      },
      {
        "name": "Search Engine Journal: 15 December reporting on the rollout",
        "href": "https://www.searchenginejournal.com/google-ads-adds-ai-max-filters-a-final-url-suffix-banner/601690/"
      },
      {
        "name": "Google Ads Help: AI Max and dynamic landing-page tracking",
        "href": "https://support.google.com/google-ads/answer/15910187?hl=en"
      },
      {
        "name": "Google Ads Help: URL options and the Test button",
        "href": "https://support.google.com/google-ads/answer/6076199?hl=en"
      }
    ]
  },
  {
    "slug": "google-search-early-research-ads-pilot",
    "date": "2026-12-07",
    "publishedDate": "2026-12-14",
    "category": "Google Search ads",
    "title": "Google is testing Search ads for early research questions",
    "summary": "Google is piloting ads for people still working out what to buy. There’s no confirmed UK launch, but advertisers can already check whether research clicks turn into qualified enquiries or sales.",
    "change": [
      "At Fortune Brainstorm AI on 7 December, Google Search chief Nick Fox said Google had started testing ads for the early, exploratory questions people ask in Search. Think “what kind of heat pump works in a Victorian terrace?”, rather than “heat pump installer in Wandsworth”. The first person might buy eventually, but they’re asking for help making a decision, not a quote.",
      "Fox did not name the participating markets, advertisers or placements. Google separately previewed a format called Conversational Discovery ads in May, but it hasn’t confirmed that this is the same test. There’s no announced UK launch or new campaign setting to switch on."
    ],
    "sections": [
      {
        "heading": "A different question needs a different landing page",
        "paragraphs": [
          "Take a fictional UK heat-pump installer. A visitor asking whether a Victorian terrace is suitable could use a page explaining insulation, where the outdoor unit might go and what a survey would check. Sending that visitor straight to a form asking for a phone number skips the very question that brought them there.",
          "A visitor looking for a local installer is further along. Show the areas you serve, what the quote covers and how to book a survey. You don’t need to rebuild the whole site. Start with one common research question that your team already answers on sales calls."
        ]
      },
      {
        "heading": "Measure research clicks without pretending they’re sales",
        "paragraphs": [
          "In the search terms you can see, separate research questions from quote-ready ones. Compare how often each group leads to a qualified enquiry or sale, allowing for the time it normally takes customers to decide. Keep views and guide downloads visible, but don’t promote them to bidding goals just to make the research traffic look cheaper.",
          "Google’s existing documentation says ads in AI Overviews and AI Mode are reported in aggregate with other Search activity, and you can’t target those surfaces exclusively. A jump in longer queries isn’t proof that your account is in Fox’s pilot. Use the review to spot where current spend is useful, not to estimate results for a placement you can’t isolate."
        ]
      }
    ],
    "takeaway": "Don’t move budget on the strength of a pilot. Find one research question you can answer better than competitors, then see whether those visitors turn into customers before paying for more of them.",
    "sources": [
      {
        "name": "Fortune: Nick Fox’s 7 December Brainstorm AI interview",
        "href": "https://fortune.com/2026/12/07/google-nick-fox-ai-best-thing-search-splinternet-ads-brainstorm-ai/"
      },
      {
        "name": "Search Engine Journal: reporting on the early research ads pilot",
        "href": "https://www.searchenginejournal.com/google-nick-fox-discovery-ads-pilot/600671/"
      },
      {
        "name": "Google: the May preview of new Search ad formats",
        "href": "https://blog.google/products/ads-commerce/google-marketing-live-search-ads/"
      },
      {
        "name": "Google Ads Help: reporting and eligibility for ads in AI-powered Search",
        "href": "https://support.google.com/google-ads/answer/18826097"
      }
    ]
  },
  {
    "slug": "google-ads-search-insights-report",
    "date": "2026-12-09",
    "publishedDate": "2026-12-11",
    "category": "Google Search reporting",
    "title": "Google Ads Search insights: see the query, ad and landing page together",
    "summary": "Google’s Search insights report shows how searches, ad copy and landing pages fit together. Use it to find where a campaign stops answering the customer’s question.",
    "change": [
      "On 9 December, The PPC Times reported finding Google’s documentation for the Search insights report. It brings the search term, the assets shown and the page the visitor reached into one view. Google describes it for Search, including AI Max, and Performance Max. The reporting date isn’t a confirmed rollout date for every account.",
      "Look under Campaigns, then Insights and reports, for Search insights. This is different from Search terms insights, which groups searches into categories. Here, the useful question is whether the search, the ad and the destination make sense together."
    ],
    "sections": [
      {
        "heading": "Find out which step went wrong",
        "paragraphs": [
          "Take a fictional UK lighting supplier bidding for trade enquiries. Someone searches for “bulk LED panels for offices”. The ad mentions trade quotes, but the visitor lands on a consumer product page with a basket and no quote option. The query and ad are doing their jobs. In that case, the landing page is the first thing to fix, not the bid.",
          "If the visitor instead reaches the right trade page but the ad promises next-day delivery the supplier can’t offer, start with the copy. And if the query itself is about replacing a single bulb, check how it matched before changing the landing page for everyone."
        ]
      },
      {
        "heading": "Check what Google changed, not just the total",
        "paragraphs": [
          "Use the source columns to see which element was supplied by the advertiser and which was matched, customised or selected by Google’s automation. An impression can enter the Google AI total when just one element was changed. That total doesn’t mean the query, headline and URL were all changed on the same impression.",
          "Look for the same mismatch across enough traffic to justify a change. Then make one change at a time so you can tell whether it helped. If you’re judging a lead campaign, compare qualified enquiries where you have that data. The report can show which path served; it can’t tell you what would have happened without the automation."
        ]
      }
    ],
    "auditNote": "Useful in an audit when AI Max or Performance Max sends traffic across several service or product pages, particularly if the pages have different conversion routes.",
    "takeaway": "Before changing bids, use the query, ad and destination together to work out what needs fixing.",
    "sources": [
      {
        "name": "Google Ads Help: Search insights report",
        "href": "https://support.google.com/google-ads/answer/18986070?hl=en"
      },
      {
        "name": "The PPC Times: 9 December coverage of the documentation",
        "href": "https://ppctimes.com/news/google-ads-search-insights-report"
      }
    ]
  },
  {
    "slug": "google-shopping-css-carousel-eea",
    "date": "2026-12-07",
    "publishedDate": "2026-12-08",
    "category": "Google Shopping",
    "title": "Google’s new Shopping carousel: check your CSS before changing bids",
    "summary": "Google scheduled changes to how Shopping ads appear in the EEA. If you sell there, check which comparison shopping service represents you before drawing conclusions from a drop in reach.",
    "change": [
      "A Google notice quoted by Search Engine Roundtable scheduled 7 December as the start of the new Shopping carousel rollout in the European Economic Area, excluding the UK and Switzerland. Comparison shopping services (CSSs) will compete to present the whole carousel. Google said the default would be a shared carousel with one reserved slot and that controls were due in early January. Use the notice to plan your checks, not as proof that a given market or campaign has switched.",
      "Italy has a separate, confirmed change. Google says it will temporarily pause paid Shopping and local inventory ads on Search, Image Search and Lens in Italy by the morning of 16 December, local time. Free listings on Search are unaffected."
    ],
    "sections": [
      {
        "heading": "Check who represents you in each market",
        "paragraphs": [
          "Start with your Merchant Center accounts and map the CSS, campaign and target country. Ask your provider how it plans to use shared and reserved positions as the controls arrive. A UK business selling into France or Germany should check those campaigns even if its UK campaigns are outside this rollout."
        ]
      },
      {
        "heading": "Keep comparison periods honest",
        "paragraphs": [
          "Save a pre-rollout view of paid Shopping impressions, spend, orders and revenue by country. If France loses visibility while UK delivery holds, the rollout is one possible explanation, not proof. Check feed eligibility, stock, promotions and conversion lag before adjusting bids. Annotate Italy separately so a change in where ads can serve doesn’t look like a drop in product demand."
        ]
      }
    ],
    "auditNote": "Relevant for retailers advertising into the EEA, especially if several CSSs represent the same catalogue or if Italy is a meaningful market.",
    "takeaway": "Check CSS coverage and annotate country-level changes before increasing bids to recover lost reach.",
    "sources": [
      {
        "name": "Google: CSS programme requirements and Italy notice",
        "href": "https://support.google.com/css-center/answer/7524491?hl=en-gb"
      },
      {
        "name": "Google: how advertising with comparison shopping services works",
        "href": "https://support.google.com/merchants/answer/12653197?hl=en-gb"
      },
      {
        "name": "Search Engine Roundtable: Google’s carousel notice and the reported rollout",
        "href": "https://www.seroundtable.com/css-google-shopping-carousel-changes-42679.html"
      }
    ]
  },
  {
    "slug": "google-ads-book-appointment-goal",
    "date": "2026-11-24",
    "publishedDate": "2026-12-08",
    "category": "Google Search measurement",
    "title": "Google Ads booking goals: a long call isn’t always an appointment",
    "summary": "Google clarified which actions it groups under Book appointment. Check what each one actually counts before you bid towards the total.",
    "change": [
      "Google’s revised guidance, reported on 24 November, explains three ways to track appointments: confirmations from an eligible booking partner, completed bookings on your own site, and calls from ads that meet a duration threshold. The documentation update doesn’t establish that all three are new.",
      "A customer who books a slot and a customer who stays on the phone for a minute can both count towards the same goal. Google also says healthcare advertisers should not use these booking links or this goal, even if the option is visible."
    ],
    "sections": [
      {
        "heading": "Compare the actions with the diary",
        "paragraphs": [
          "In a fictional account, 16 website confirmations and 24 qualifying calls could appear as 40 appointment conversions. If only eight of those callers booked, that’s 24 appointments, assuming no overlap. Compare call outcomes against your booking system before treating a call threshold as a reliable proxy. Check whether the same booking can appear in more than one tracking source."
        ]
      },
      {
        "heading": "Review what the campaign actually bids towards",
        "paragraphs": [
          "Break out results by conversion action and check which goals the campaign uses. A Primary call action can inform bidding when the campaign uses its goal. A Secondary action normally stays in All conversions for observation, but it can still inform bidding if it is included in a custom goal the campaign uses. If calls are mostly enquiries, keep reporting them without assuming they should count the same as confirmed bookings. Where booking numbers are sparse, test any change on one campaign before rolling it out."
        ]
      }
    ],
    "auditNote": "Useful for eligible service businesses, hotels and venues that take bookings through a mix of their site, a partner and the phone.",
    "takeaway": "Keep calls and confirmed appointments separate in reporting. Only treat calls as a comparable bidding signal if booking data backs it up.",
    "sources": [
      {
        "name": "Google Ads Help: about the Book appointment conversion goal",
        "href": "https://support.google.com/google-ads/answer/17199940?hl=en-GB"
      },
      {
        "name": "Google Ads Help: Primary and Secondary conversion actions",
        "href": "https://support.google.com/google-ads/answer/11461796?hl=en-GB"
      },
      {
        "name": "Search Engine Land: 24 November coverage of the revised guidance",
        "href": "https://searchengineland.com/google-ads-expands-guidance-on-book-appointment-conversion-goal-502960"
      }
    ]
  },
  {
    "slug": "google-ads-ai-max-dsa-click-accreditation",
    "date": "2026-11-22",
    "publishedDate": "2026-12-07",
    "category": "Google Search measurement",
    "title": "Google Ads click accreditation: where AI Max and Dynamic Search Ads sit",
    "summary": "Google’s methodology puts AI Max and Dynamic Search Ads outside the MRC process for Search campaign clicks. Here’s what that means for reporting and how to judge the traffic separately.",
    "change": [
      "A Search campaign can report one total for clicks even when the traffic came through different types of matching. Google’s methodology says that clicks from AI Max and Dynamic Search Ads (DSA) fall outside the Media Rating Council’s accreditation process for Search campaign clicks. PPC News Feed reported the clarification on 22 November. Google’s methodology doesn’t give an effective date for the clarification.",
      "That is a distinction about what was independently assessed. It doesn’t mean Google stopped counting those clicks, that the clicks are invalid or that accreditation was withdrawn."
    ],
    "sections": [
      {
        "heading": "What to say in a client report",
        "paragraphs": [
          "In March, the MRC confirmed continuing accreditation for specified Google Ads click and invalid-click measurements. Google’s methodology spells out the exclusions for AI Max and DSA. If you mention accreditation in a client report, name the measurement and its scope in the same sentence. Avoid calling the whole campaign MRC-accredited when its click total may include activity outside that scope.",
          "Accreditation and lead quality are different questions. For the latter, compare what the account reports with which enquiries the client’s sales team actually qualifies, where that data is available."
        ]
      },
      {
        "heading": "How to spot AI Max expansion in your data",
        "paragraphs": [
          "Google’s ValueTrack documentation shows why keyword match type alone can miss expansion traffic. For example, matchtype=b can appear alongside search_term_matchtype=a. The first value identifies the broad-match keyword credited with the click; the second identifies a search term matched through AI Max expansion. If you already collect those parameters, you can break out that traffic instead of treating it as ordinary broad match. Keep unclassified traffic separate rather than assuming it came from standard keyword matches."
        ]
      },
      {
        "heading": "When cheaper enquiries cost more",
        "paragraphs": [
          "In a fictional account, AI Max expansion spends £600 for 30 enquiries, while standard keyword matches spend £600 for 20. Expansion looks cheaper at £20 per enquiry versus £30. But if the sales team qualifies six of the expansion enquiries and ten of the others, the figures flip to £100 versus £60 per qualified lead.",
          "Before changing bids or budgets, check that both groups had the same time to qualify and that missing tracking didn’t skew either group. Even then, the comparison doesn’t tell you how many of those leads would have arrived without expansion. That’s a question for a controlled test."
        ]
      }
    ],
    "auditNote": "Relevant when an account uses AI Max or DSA and its reporting makes a campaign-wide accreditation claim or blends traffic from different matching routes.",
    "takeaway": "Be precise about what accreditation covers. Decide what to do with expansion traffic based on qualified outcomes, not the campaign’s blended cost per enquiry.",
    "sources": [
      {
        "name": "Google Ads Help: click measurement and accreditation methodology",
        "href": "https://support.google.com/google-ads/answer/2616016?hl=en-GB"
      },
      {
        "name": "PPC News Feed: 22 November coverage",
        "href": "https://ppcnewsfeed.com/ppc-news/2026-11/ai-max-and-dsa-fall-outside-googles-mrc-click-accreditation/"
      },
      {
        "name": "Media Rating Council: March 2026 accreditation letter",
        "href": "https://www.mediaratingcouncil.org/sites/default/files/Accreditation%20Letters/Google/GI033126_Google_Ads_Accreditation_Letter.pdf"
      },
      {
        "name": "Google Ads Help: ValueTrack parameter reference",
        "href": "https://support.google.com/google-ads/answer/2375447/about-valuetrack-parameters?hl=en"
      },
      {
        "name": "Search Engine Land: AI Max ValueTrack coverage",
        "href": "https://searchengineland.com/google-ads-introduces-new-valuetrack-parameter-to-identify-ai-max-traffic-501420"
      }
    ]
  },
  {
    slug: "google-ai-mode-ads-uk-rollout",
    date: "2026-10-28",
    publishedDate: "2026-12-03",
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
    publishedDate: "2026-12-03",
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
    publishedDate: "2026-12-03",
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
    publishedDate: "2026-12-03",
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
    publishedDate: "2026-12-03",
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

export function newsByMonth() {
  const months = new Map<string, Story[]>();
  for (const story of [...paidSearchNews].sort((a, b) => b.date.localeCompare(a.date))) {
    const month = story.date.slice(0, 7);
    const stories = months.get(month) ?? [];
    stories.push(story);
    months.set(month, stories);
  }
  return Array.from(months, ([key, stories]) => ({
    key,
    label: new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${key}-01`)),
    stories,
  }));
}
