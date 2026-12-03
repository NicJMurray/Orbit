import type { Metadata } from "next";
import { newsDate, newsPath, paidSearchNews } from "../../lib/paid-search-news";
import "./news.css";

const title = "Paid search news";
const description = "Google Ads and paid search updates, with Orbit Audits’ take on what changed and which account decisions it affects.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: newsPath },
  openGraph: { title, description, url: newsPath, type: "website" },
};

export default function NewsIndex() {
  return (
    <main id="main-content">
      <section className="hero audit-hero" aria-labelledby="news-title">
        <div className="wrap orbit-news-hero">
          <h1 id="news-title">Paid search <em>news</em></h1>
          <p className="hero-intro">What’s changed in Google Ads, what it means for your Search campaigns and what we’d look at before changing spend.</p>
        </div>
      </section>
      <section className="light-section section-space" aria-labelledby="archive-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="archive-title">October 2026</h2>
            <p>Five updates from October, one per week. Dates refer to the news, not when Orbit published the analysis.</p>
          </div>
          <ul className="orbit-news-list">
            {paidSearchNews.map(story => (
              <li key={story.slug} className="audit-card">
                <p className="orbit-news-meta"><time dateTime={story.date}>{newsDate(story.date)}</time> · {story.category}</p>
                <h3><a href={`${newsPath}/${story.slug}`}>{story.title}</a></h3>
                <p>{story.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
