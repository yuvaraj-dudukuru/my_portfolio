import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn.js';
import StatusBadge from '../ui/StatusBadge.jsx';
import Tag from '../ui/Tag.jsx';

const TONES = {
  accent: 'bg-accent text-accent-ink',
  cyan: 'bg-cyan text-cyan-ink',
  plain: 'bg-ink text-bg',
};

/**
 * Case-study card designed for rapid engineering assessment:
 * displays the live system layer topology, primary shipped result, stack, and
 * direct source/demo shortcuts while keeping one primary card link.
 */
export default function WorkCard({ item, tone = 'accent' }) {
  return (
    <article className="card-interactive group flex h-full flex-col">
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-3 border-b-2 border-hard px-4 py-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] sm:px-6',
          TONES[tone] ?? TONES.accent,
        )}
      >
        <span>[ Work / {item.index} ]</span>
        <span className="flex items-center gap-3">
          <span className="opacity-75">{item.domains.join(' · ')}</span>
          <span>{item.year}</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        {/* Two chunks on wide screens: the story (what + outcome) on the left,
            the evidence (pipeline + stack) on the right. A recruiter scanning a
            stack of cards reads the left column top to bottom and only drops
            into the right when something hooks them. On narrow screens the
            columns simply stack in that same reading order. */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0">
            <div className="flex flex-wrap-reverse items-start justify-between gap-x-4 gap-y-2">
              <div>
                <h3 className="text-display-sm font-extrabold uppercase tracking-tight text-ink">
                  <Link to={`/work/${item.slug}`} className="stretched">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-faint">
                  {item.role}
                </p>
              </div>
              <StatusBadge tone={item.status === 'Live' ? 'positive' : 'muted'}>
                {item.status}
              </StatusBadge>
            </div>

            <p className="prose-body mt-4 max-w-prose">{item.oneLiner}</p>

            {/* The outcome is the claim a reader is actually assessing, so it is
                labelled and sits directly under the one-liner rather than after
                the diagram. */}
            {item.results?.[0] ? (
              <div className="mt-5 max-w-prose border-l-4 border-accent pl-3">
                <p className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] text-faint">
                  Outcome
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink">{item.results[0]}</p>
              </div>
            ) : null}
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            {/* System pipeline preview — visual architecture chunking so recruiters
                grasp system topology in under two seconds. On card hover/focus the
                nodes light up in order, tracing the request path. */}
            {item.architecture?.length ? (
              <div className="blueprint-surface border-2 border-hard p-3.5">
                <p className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] text-faint">
                  System pipeline
                </p>
                <ol className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {item.architecture.map((node, index) => (
                    <li key={node.layer} className="flex items-center gap-1.5">
                      <span
                        className="pipeline-node border-2 border-hard bg-surface px-2 py-1 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-ink"
                        style={{ '--i': index }}
                      >
                        {node.layer}
                      </span>
                      {index < item.architecture.length - 1 ? (
                        <span aria-hidden="true" className="font-mono text-xs font-bold text-accent-text">
                          →
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            <div>
              <p className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] text-faint">
                Stack
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {item.stack.slice(0, 5).map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
                {item.stack.length > 5 ? (
                  <li>
                    <Tag tone="muted">+{item.stack.length - 5}</Tag>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t-2 border-hard pt-5">
          <span
            className="inline-flex items-center gap-2 border-b-2 border-accent pb-1 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink"
            aria-hidden="true"
          >
            Read case study
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
          </span>

          {item.links?.live || item.links?.github ? (
            <div className="relative z-10 flex items-center gap-2">
              {item.links.live ? (
                <a
                  href={item.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nb-press-sm inline-flex h-10 cursor-pointer items-center gap-1.5 border-2 border-hard bg-accent px-3 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-accent-ink shadow-nb-sm"
                >
                  Live
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {item.links.github ? (
                <a
                  href={item.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.title} source on GitHub`}
                  className="nb-press-sm inline-flex h-10 cursor-pointer items-center gap-1.5 border-2 border-hard bg-surface px-3 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-ink shadow-nb-sm"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Source</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
