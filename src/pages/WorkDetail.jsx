import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Button from '../components/ui/Button.jsx';
import MetaList from '../components/ui/MetaList.jsx';
import Reveal, { prefersReducedMotion } from '../components/ui/Reveal.jsx';
import StatusBadge from '../components/ui/StatusBadge.jsx';
import Tag from '../components/ui/Tag.jsx';
import { getWork, work } from '../data/work.js';
import Seo from '../seo/Seo.jsx';
import { workMeta } from '../seo/routes.js';
import { breadcrumbSchema, projectSchema } from '../seo/schema.js';

// On wide screens the section label moves into its own narrow column beside
// the text (an editorial side-label layout), so the article fills the space
// next to the sidebar while paragraphs keep a readable measure.
function Section({ id, title, wide = false, children }) {
  return (
    <Reveal
      as="section"
      id={id}
      className="scroll-mt-24 border-t-2 border-hard pt-8 xl:grid xl:grid-cols-[11rem_minmax(0,1fr)] xl:gap-10"
    >
      <h2 className="label">{title}</h2>
      {/* `wide` is for diagrams and image grids, which read fine past the prose measure. */}
      <div className={`mt-5 min-w-0 xl:mt-0 ${wide ? '' : 'max-w-prose'}`}>{children}</div>
    </Reveal>
  );
}

// Silent clips that behave like GIFs: they play only while on screen, and never
// on their own when the visitor prefers reduced motion (controls stay for that).
function Clip({ src, width, height }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      width={width}
      height={height}
      muted
      loop
      playsInline
      controls
      preload="metadata"
      className="w-full border-2 border-hard bg-bg-subtle"
    />
  );
}

function Caption({ children }) {
  return <figcaption className="mt-2 font-mono text-[0.6875rem] text-faint">{children}</figcaption>;
}

// Blocks for `kind: 'study'` sections. A closed set, like the article blocks:
// data never injects markup.
function Block({ block }) {
  switch (block.type) {
    case 'video':
      return (
        <figure>
          <Clip src={block.src} width={block.width} height={block.height} />
          <Caption>{block.caption}</Caption>
        </figure>
      );
    case 'images':
      return (
        <figure>
          <div className="grid gap-4 sm:grid-cols-2">
            {block.items.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
                className="w-full border-2 border-hard"
              />
            ))}
          </div>
          <Caption>{block.caption}</Caption>
        </figure>
      );
    case 'quote':
      return (
        <blockquote className="max-w-prose border-l-4 border-accent bg-bg-subtle p-5">
          <p className="text-lg font-bold leading-snug text-ink">“{block.text}”</p>
          <footer className="mt-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
            {block.cite}
          </footer>
        </blockquote>
      );
    case 'list':
      return (
        <ul className="flex max-w-prose flex-col gap-4">
          {block.items.map((li) => (
            <li key={li.term} className="prose-body flex gap-3">
              <span className="mt-2.5 h-px w-4 shrink-0 bg-hard" aria-hidden="true" />
              <span>
                <strong className="font-bold text-ink">{li.term}:</strong> {li.text}
              </span>
            </li>
          ))}
        </ul>
      );
    default:
      return <p className="prose-body max-w-prose">{block.text}</p>;
  }
}

export default function WorkDetail() {
  const { slug } = useParams();
  const item = getWork(slug);

  if (!item) return <Navigate to="/404" replace />;

  const meta = workMeta(item);
  const position = work.findIndex((entry) => entry.slug === item.slug);
  const next = work[(position + 1) % work.length];
  const repo = item.links.github;
  const live = item.links.live;
  const original = item.links.original;
  const isStudy = item.kind === 'study';

  const jumpSections = item.sections
    ? item.sections.map((section) => ({ id: section.id, label: section.title }))
    : [
        { id: 'problem', label: 'Problem', show: Boolean(item.problem) },
        { id: 'approach', label: 'Approach', show: item.approach?.length > 0 },
        { id: 'architecture', label: 'Architecture', show: item.architecture?.length > 0 },
        { id: 'decisions', label: 'Decisions', show: item.decisions?.length > 0 },
        { id: 'challenges', label: 'Challenges', show: item.challenges?.length > 0 },
        { id: 'results', label: 'Results', show: item.results?.length > 0 },
      ].filter((entry) => entry.show);

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={meta.path}
        type="article"
        schema={[
          projectSchema(item, meta.path),
          breadcrumbSchema([
            { label: 'Home', to: '/' },
            { label: 'Work', to: '/work' },
            { label: item.title, to: meta.path },
          ]),
        ]}
      />

      <div className="shell pb-10 pt-28 sm:pt-32">
        <Breadcrumbs
          trail={[
            { label: 'Work', to: '/work' },
            { label: item.title, to: meta.path },
          ]}
        />

        <p className="label">
          <span className="text-accent-text">{item.index}</span>
          <span className="px-2 text-line-strong">/</span>
          {item.year}
        </p>

        <h1 className="mt-5 max-w-3xl text-display-lg font-extrabold uppercase tracking-tight text-ink">{item.title}</h1>
        <p className="prose-body mt-5 max-w-prose text-base sm:text-lg">{item.oneLiner}</p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {live ? (
            <Button href={live} target="_blank" rel="noopener noreferrer" size="md">
              {isStudy ? 'Visit the site' : 'Live demo'}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}
          {original ? (
            <Button
              href={original}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="md"
            >
              Original case study
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}
          {repo ? (
            <Button
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="md"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Source repository
            </Button>
          ) : null}
          {!live ? (
            <span className="font-mono text-[0.6875rem] text-faint">
              No public demo — the source is the artefact
            </span>
          ) : null}
        </div>
      </div>

      <article className="shell grid gap-12 pb-10 lg:grid-cols-[1fr_18rem] lg:gap-16 xl:grid-cols-[1fr_22rem]">
        <div className="flex flex-col gap-10">
          {item.caseStudyStatus === 'in-progress' ? (
            <Reveal className="border-2 border-dashed border-hard bg-bg-subtle p-5">
              <StatusBadge tone="accent">Case study in progress</StatusBadge>
              <p className="prose-body mt-3 text-[0.9375rem]">
                The project is real and deployed; the written breakdown below is still short. It
                will be expanded rather than padded.
              </p>
            </Reveal>
          ) : null}

          {item.credit ? (
            <Reveal className="border-2 border-dashed border-hard bg-bg-subtle p-5">
              <StatusBadge tone="accent">Study, not my build</StatusBadge>
              <p className="prose-body mt-3 text-[0.9375rem]">{item.credit}</p>
            </Reveal>
          ) : null}

          {item.sections?.map((section) => (
            <Section key={section.id} id={section.id} title={section.title} wide>
              <div className="flex flex-col gap-6">
                {section.blocks.map((block, i) => (
                  <Block key={`${block.type}-${i}`} block={block} />
                ))}
              </div>
            </Section>
          ))}

          {item.problem ? (
            <Section id="problem" title="Problem">
              <p className="prose-body">{item.problem}</p>
            </Section>
          ) : null}

          {item.approach?.length ? (
            <Section id="approach" title="Approach">
              <ul className="flex flex-col gap-4">
                {item.approach.map((point) => (
                  <li key={point.slice(0, 32)} className="prose-body flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-hard" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          {item.architecture?.length ? (
            <Section id="architecture" title="Architecture" wide>
              <div className="blueprint-surface border-2 border-hard p-4 sm:p-5">
                <p className="mb-4 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-faint">
                  Layer sequence ({item.architecture.length} stages)
                </p>
                <dl className="flex flex-col gap-2">
                  {item.architecture.map((row, i) => (
                    <div key={row.layer}>
                      <div className="grid gap-2 border-2 border-hard bg-surface p-4 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4">
                        <dt className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-accent-text">
                          <span className="border border-hard bg-bg px-1.5 py-0.5 text-[0.625rem] text-ink">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          {row.layer}
                        </dt>
                        <dd className="text-sm leading-relaxed text-ink">{row.detail}</dd>
                      </div>
                      {i < item.architecture.length - 1 ? (
                        <div
                          className="flex justify-center py-0.5 font-mono text-xs font-bold text-accent-text"
                          aria-hidden="true"
                        >
                          ↓
                        </div>
                      ) : null}
                    </div>
                  ))}
                </dl>
              </div>
            </Section>
          ) : null}

          {item.decisions?.length ? (
            <Section id="decisions" title="Decisions that mattered">
              <div className="flex flex-col gap-6">
                {item.decisions.map((decision, i) => (
                  <div key={decision.title} className="border-l-4 border-accent bg-bg-subtle p-5">
                    <p className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] text-faint">
                      Decision {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-1.5 text-base font-extrabold uppercase tracking-tight text-ink">
                      {decision.title}
                    </h3>
                    <p className="prose-body mt-2 text-sm sm:text-[0.9375rem]">{decision.body}</p>
                  </div>
                ))}
              </div>
            </Section>
          ) : null}

          {item.challenges?.length ? (
            <Section id="challenges" title="Challenges">
              <ul className="flex flex-col gap-4">
                {item.challenges.map((challenge) => (
                  <li key={challenge.slice(0, 32)} className="prose-body flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-hard" aria-hidden="true" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          {item.results?.length ? (
            <Section id="results" title="Where it stands">
              <ul className="flex flex-col gap-4">
                {item.results.map((result) => (
                  <li key={result.slice(0, 32)} className="prose-body flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          {/* Screenshots render automatically once real ones exist in the data;
              placeholder frames would say less than the write-up already does. */}
          {item.screenshots?.length ? (
            <Section id="screens" title="Screens" wide>
              <div className="grid gap-4 sm:grid-cols-2">
                {item.screenshots.map((shot) => (
                  <figure key={shot.src}>
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full border-2 border-hard"
                    />
                    {shot.caption ? (
                      <figcaption className="mt-2 font-mono text-[0.6875rem] text-faint">
                        {shot.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            </Section>
          ) : null}
        </div>

        <aside className="flex flex-col gap-8 lg:sticky lg:top-24 lg:self-start">
          {jumpSections.length ? (
            <nav aria-label="Case study sections" className="border-2 border-hard bg-surface p-4">
              <p className="label">Jump to</p>
              <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1.5">
                {jumpSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted transition-colors hover:text-accent-text"
                    >
                      <span className="text-accent-text" aria-hidden="true">
                        →
                      </span>
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          <MetaList
            items={[
              { label: 'Role', value: item.role },
              { label: 'Status', value: item.status },
              { label: 'Context', value: item.context },
              {
                label: 'Stack',
                value: (
                  <ul className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <li key={tech}>
                        <Tag>{tech}</Tag>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                label: 'Domains',
                value: item.domains.join(' · '),
              },
            ]}
          />
        </aside>
      </article>

      <nav className="shell flex flex-col gap-4 border-t-2 border-hard py-10 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/work"
          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          All work
        </Link>
        <Link
          to={`/work/${next.slug}`}
          className="group inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-accent-text"
        >
          <span className="label">Next</span>
          {next.title}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </nav>
    </>
  );
}
