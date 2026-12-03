import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newsAuthors, newsDate, newsPath, octoberArchivePublished, paidSearchNews } from "../../../lib/paid-search-news";
import "../news.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return paidSearchNews.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = paidSearchNews.find(item => item.slug === slug);
  if (!story) return {};
  const url = `${newsPath}/${story.slug}`;
  return {
    title: story.title,
    description: story.summary,
    alternates: { canonical: url },
    authors: newsAuthors.map(name => ({ name })),
    openGraph: { title: story.title, description: story.summary, url, type: "article", authors: [...newsAuthors], publishedTime: octoberArchivePublished },
  };
}

export default async function NewsArticle({ params }: Props) {
  const { slug } = await params;
  const story = paidSearchNews.find(item => item.slug === slug);
  if (!story) notFound();
  return (
    <main id="main-content">
      <article aria-labelledby="story-title">
        <header className="hero audit-hero">
          <div className="wrap orbit-news-hero orbit-news-story">
            <p className="section-link"><a href={newsPath}>← All paid search news</a></p>
            <p className="orbit-news-meta">News date: <time dateTime={story.date}>{newsDate(story.date)}</time> · {story.category}</p>
            <h1 id="story-title">{story.title}</h1>
            <p className="hero-intro">{story.summary}</p>
            <p className="orbit-news-meta">By {newsAuthors.join(" and ")}, Orbit Audits · Published <time dateTime={octoberArchivePublished}>{newsDate(octoberArchivePublished)}</time></p>
          </div>
        </header>
        <div className="light-section section-space">
          <div className="wrap orbit-news-story orbit-news-body">
            <section aria-labelledby="news-change">
              <h2 id="news-change">What changed</h2>
              {story.change.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              <p><a href={story.sources[0].href}>{story.sources[0].name}</a></p>
            </section>
            {story.sections.map((section, index) => (
              <section key={section.heading} aria-labelledby={`news-detail-${index}`}>
                <h2 id={`news-detail-${index}`}>{section.heading}</h2>
                {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            <aside className="audit-card" aria-labelledby="news-takeaway">
              <h2 id="news-takeaway">The takeaway</h2>
              <p>{story.takeaway}</p>
            </aside>
            {story.auditNote && <p className="orbit-news-meta"><strong>Audit relevance:</strong> {story.auditNote}</p>}
            <section aria-labelledby="news-sources">
              <h2 id="news-sources">Sources</h2>
              <ul>{story.sources.map(source => <li key={source.href}><a href={source.href}>{source.name}</a></li>)}</ul>
            </section>
            <p><a href={newsPath}>More paid search news</a></p>
          </div>
        </div>
      </article>
    </main>
  );
}
