import { ArrowRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { now } from '../../data/now.js';
import { profile } from '../../data/profile.js';
import Button from '../ui/Button.jsx';
import SplitText from '../ui/SplitText.jsx';

// One current item per strand, read straight from /now so the hero cannot drift
// out of date independently of the page that owns that information.
const snapshot = now.sections
  .filter((section) => section.id !== 'exploring')
  .map((section) => ({ label: section.label, item: section.items[0] }));

// "100+" counts up to 100 and keeps the "+". The number itself is drawn by CSS
// (.count-up), so screen readers get the real value from the sr-only copy.
function CountUp({ value }) {
  const match = /^(\d+)(.*)$/.exec(value);
  if (!match) return value;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="count-up" style={{ '--count': match[1] }}>
        {match[2]}
      </span>
    </>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-hard" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0 grid-field" aria-hidden="true" />

      <div className="shell relative grid gap-10 pb-14 pt-24 sm:pt-28 lg:grid-cols-[1.38fr_1fr] lg:items-start lg:gap-12 lg:pb-20 lg:pt-32">
        <div className="min-w-0 animate-reveal-up">
          <p className="label flex flex-wrap items-center gap-x-2.5 gap-y-2">
            <span className="border-2 border-hard bg-surface px-2.5 py-1 text-ink">
              {profile.name}
            </span>
            <span>
              / {profile.location} · {profile.timezone}
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-display-xl font-extrabold uppercase tracking-tight text-ink"
          >
            <SplitText text="AI & Data Science" />
            <br />
            <span className="stamp-in mt-1.5 inline-block border-2 border-hard bg-accent px-3.5 text-accent-ink shadow-nb">
              <SplitText text="Engineer" start={14} />
            </span>
          </h1>

          <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted sm:text-sm sm:tracking-[0.18em]">
            <span>Builder</span>
            <span className="text-accent-text" aria-hidden="true">/</span>
            <span>Educator</span>
            <span className="text-accent-text" aria-hidden="true">/</span>
            <span>Experimenter</span>
          </p>

          <p className="prose-body mt-5 max-w-prose text-base sm:text-lg">
            I design reproducible AI systems, ship full-stack software end to end, and teach
            project-based engineering cohorts — turning messy problems into working tools.
          </p>

          {/* CTA hierarchy follows the two highest-intent visitor jobs. A
              recruiter's next steps are "show me the work" and "give me the
              résumé", so those are the two weighted buttons. Courses serve a
              different audience and stay reachable, but as a quiet text link
              so they do not compete for the first click (Hick's law). */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Button to="/work" size="lg">
              Explore case studies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={profile.resumeUrl} size="lg" variant="secondary">
              Résumé (PDF)
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Link
              to="/learn"
              className="link-underline inline-flex min-h-[44px] items-center font-mono text-xs font-bold uppercase tracking-[0.12em] text-muted hover:text-ink"
            >
              Or browse live courses
            </Link>
          </div>

          {/* Anchoring proof bar: lead with verifiable track-record signals above the
              fold instead of burying them near the footer. */}
          <dl className="mt-10 grid grid-cols-1 divide-y-2 divide-hard border-2 border-hard bg-surface shadow-nb sm:grid-cols-3 sm:divide-x-2 sm:divide-y-0">
            {profile.signals.map((signal, i) => (
              <div
                key={signal.label}
                className="animate-reveal-up p-4 sm:p-5"
                style={{ animationDelay: `${420 + i * 90}ms` }}
              >
                <dt className="label">{signal.label}</dt>
                <dd className="tabular mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  <CountUp value={signal.value} />
                </dd>
                <p className="mt-1 text-xs leading-snug text-faint">{signal.note}</p>
              </div>
            ))}
          </dl>

          <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            {profile.roles
              .filter((role) => role.current)
              .map((role) => (
                <li
                  key={role.org}
                  className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint"
                >
                  <span className="font-bold text-ink">{role.role}</span> · {role.org}
                </li>
              ))}
            <li className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
              <span className="font-bold text-ink">Past</span> · COO, Fraylon Technologies
            </li>
          </ul>
        </div>

        {/* Identity + live snapshot console. Each item links directly to its owning page
            so curiosity converts straight into navigation. */}
        <aside
          className="card min-w-0 animate-reveal-up shadow-nb lg:mt-2"
          style={{ animationDelay: '90ms' }}
          aria-label="Current status and links"
        >
          <div className="flex items-center justify-between gap-4 border-b-2 border-hard bg-ink px-4 py-2.5 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-bg">
            <span>[ Currently ]</span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 animate-blink bg-bg" aria-hidden="true" />
              Active
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 border-b-2 border-hard bg-bg-subtle px-4 py-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <img
                src="/images/profile.jpg"
                alt={`${profile.name}, portrait`}
                width="512"
                height="512"
                decoding="async"
                className="h-12 w-12 shrink-0 border-2 border-hard object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold uppercase tracking-tight text-ink">
                  {profile.name}
                </p>
                <p className="truncate font-mono text-[0.6875rem] text-muted">
                  Co-Founder · Lumora Space
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="nb-press-sm inline-flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-hard bg-surface text-ink shadow-nb-sm"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="nb-press-sm inline-flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-hard bg-surface text-ink shadow-nb-sm"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <ul className="flex flex-col divide-y-2 divide-line">
            {snapshot.map(({ label, item }) => (
              <li key={label}>
                {item.href ? (
                  <Link
                    to={item.href}
                    className="group flex items-center justify-between gap-4 px-4 py-4 transition-colors hover:bg-surface-hover"
                  >
                    <div className="min-w-0">
                      <span className="label block text-accent-text">[ {label} ]</span>
                      <span className="mt-1 block truncate text-sm font-bold leading-snug text-ink">
                        {item.title}
                      </span>
                      <span className="mt-1 line-clamp-1 block text-xs text-muted">
                        {item.detail}
                      </span>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-1 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </Link>
                ) : (
                  <div className="px-4 py-4">
                    <span className="label block">[ {label} ]</span>
                    <p className="mt-1 text-sm font-bold leading-snug text-ink">{item.title}</p>
                    <p className="mt-1 line-clamp-1 text-xs text-muted">{item.detail}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-x-4 border-t-2 border-hard bg-bg-subtle px-4 py-1">
            <Link
              to="/now"
              className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-ink"
            >
              <span className="border-b-2 border-accent pb-0.5">What I&rsquo;m doing now</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center font-mono text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
            >
              Get in touch →
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
