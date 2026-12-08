import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { publishedArticles, plannedTopics } from '../../data/writing.js';
import ArticleCard from '../cards/ArticleCard.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import Tag from '../ui/Tag.jsx';

export default function WritingPreview({ index = '07' }) {
  const hasArticles = publishedArticles.length > 0;

  return (
    <section className="section shell" aria-labelledby="writing-preview">
      <SectionHeader
        id="writing-preview"
        index={index}
        label="Writing"
        title={hasArticles ? 'Notes from inside the work' : 'Engineering notes, in drafting'}
        description="Decisions are more useful written down than remembered. These are the architectural teardowns currently being written."
        action={{
          label: hasArticles ? 'All writing' : 'View drafting queue',
          to: '/writing',
        }}
      />

      <div className="mt-12">
        {hasArticles ? (
          publishedArticles.slice(0, 3).map((article, i) => (
            <Reveal key={article.slug} delay={i * 60}>
              <ArticleCard article={article} />
            </Reveal>
          ))
        ) : (
          /* Intentional editorial drafting grid rather than an empty-archive box:
             frames upcoming writing as curiosity-gap substance without Negativity Bias. */
          <div className="grid gap-4 md:grid-cols-3">
            {plannedTopics.map((topic, i) => (
              <Reveal key={topic.title} delay={i * 60} className="h-full">
                <Link
                  to="/writing"
                  className="card-interactive group flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <Tag tone="muted">{topic.category}</Tag>
                      <span className="font-mono text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-accent-text">
                        Drafting
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-extrabold leading-snug tracking-tight text-ink">
                      {topic.title}
                    </h3>
                    <p className="prose-body mt-2.5 text-sm">{topic.note}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-ink">
                    Suggest a topic
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
