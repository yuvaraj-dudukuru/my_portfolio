import { ArrowRight, Clock, Layers, Signal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn.js';
import StatusBadge from '../ui/StatusBadge.jsx';

/**
 * Courses are a product, not a portfolio item, so this card carries what a
 * buying decision needs: visual anchoring on the featured track, level, length,
 * concrete capstone deliverable, price, and one clear action.
 */
export default function CourseCard({ course, highlighted = false }) {
  const isPlanned = course.status === 'planned';
  const isFeatured = Boolean(course.featured);

  return (
    <article
      className={cn(
        'card-interactive group flex h-full flex-col',
        // Visual anchoring: only the featured course uses the solid accent header
        // and deeper offset shadow so the buyer has an immediate reference point.
        isFeatured && 'border-4 shadow-nb-lg',
        // Use outline instead of Tailwind ring so it never collides with box-shadow.
        highlighted && 'outline outline-4 outline-offset-4 outline-accent',
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between gap-3 border-b-2 border-hard px-5 py-2.5 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em]',
          isFeatured || highlighted
            ? 'bg-accent text-accent-ink'
            : isPlanned
              ? 'bg-bg-subtle text-faint'
              : 'bg-surface text-ink',
        )}
      >
        <span>
          [ {course.code}
          {highlighted ? ' · Best match' : isFeatured ? ' · Featured' : ''} ]
        </span>
        <span>{course.duration}</span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {isFeatured ? (
          <StatusBadge tone="accent">Most popular</StatusBadge>
        ) : isPlanned ? (
          <StatusBadge tone="muted">In development</StatusBadge>
        ) : (
          <StatusBadge tone="positive">Enrolling</StatusBadge>
        )}

        <h3 className="mt-4 text-display-sm font-extrabold uppercase leading-tight tracking-tight text-ink">
          <Link to={`/learn/${course.slug}`} className="stretched">
            {course.title}
          </Link>
        </h3>
        <p className="prose-body mt-3 text-[0.9375rem]">{course.tagline}</p>

        <ul className="mt-5 flex flex-col gap-2.5 text-sm font-medium text-muted">
          <li className="flex items-center gap-2.5">
            <Signal className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
            {course.levelDetail}
          </li>
          <li className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
            {course.format}
          </li>
          {course.modules.length ? (
            <li className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
              {course.modules.length} modules · {course.projects.length || 1} project
            </li>
          ) : null}
        </ul>

        {/* Tangible outcome framing — shifts focus from syllabus hours to
            what the learner actually walks away having built. */}
        {course.projects?.[0] ? (
          <div className="mt-5 flex-1 border-l-4 border-accent bg-bg-subtle px-3.5 py-2.5">
            <p className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] text-faint">
              You finish with
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink">{course.projects[0]}</p>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        <div className="mt-7 flex items-end justify-between gap-4 border-t-2 border-hard pt-5">
          <div>
            {course.price ? (
              <>
                <p className="label">{course.price.note}</p>
                <p className="tabular mt-1.5 text-2xl font-extrabold text-ink">
                  {course.price.display}
                </p>
              </>
            ) : (
              <p className="label">Pricing not yet set</p>
            )}
          </div>
          <span
            className={cn(
              'inline-flex items-center gap-2 border-2 border-hard px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors',
              isFeatured
                ? 'bg-accent text-accent-ink group-hover:bg-ink group-hover:text-bg'
                : 'bg-surface text-ink group-hover:bg-accent group-hover:text-accent-ink',
            )}
            aria-hidden="true"
          >
            {isPlanned ? 'Details' : 'View syllabus'}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
