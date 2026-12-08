import type { Metadata } from "next";
import { newsByMonth, newsDate, newsPath } from "../../lib/paid-search-news";
import "./news.css";

const title = "Paid search news";
const description = "Google Ads and paid search updates, with Aubit’s take on what changed and which account decisions it affects.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: newsPath },
  openGraph: { title, description, url: newsPath, siteName: "Aubit", type: "website" },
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
          <div className="section-heading split-heading">
            <h2 id="archive-title">News archive</h2>
            <p>Grouped by when the news happened. Each article shows when Aubit published its analysis.</p>
          </div>
          <div className="orbit-news-months">
            {newsByMonth().map(({ key, label, stories }) => (
              <section key={key} aria-labelledby={`news-month-${key}`}>
                <h3 id={`news-month-${key}`}>{label}</h3>
                <ul className="orbit-news-list">
                  {stories.map(story => (
                    <li key={story.slug} className="audit-card">
                      <p className="orbit-news-meta"><time dateTime={story.date}>{newsDate(story.date)}</time> · {story.category}</p>
                      <h4><a href={`${newsPath}/${story.slug}`}>{story.title}</a></h4>
                      <p>{story.summary}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
