import { profile } from '../../data/profile.js';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';

export default function AboutPreview({ index = '06' }) {
  return (
    <section className="section shell" aria-labelledby="about-preview">
      <SectionHeader
        id="about-preview"
        index={index}
        label="About"
        title="Builder first, teacher because of it"
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Reveal>
          <div className="prose-body max-w-prose text-base">
            {profile.summary.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/about" variant="secondary">
              Full background &amp; roles
            </Button>
            <Button href={profile.resumeUrl} variant="ghost">
              Résumé (PDF)
            </Button>
          </div>
        </Reveal>

        <Reveal delay={80} className="flex flex-col gap-8">
          <div className="flex items-center gap-5 border-2 border-hard bg-surface p-4 shadow-nb">
            <img
              src="/images/profile.jpg"
              alt={`${profile.name}, portrait`}
              width="512"
              height="512"
              loading="lazy"
              decoding="async"
              className="h-24 w-24 shrink-0 border-2 border-hard object-cover"
            />
            <div>
              <p className="label">Credentials</p>
              <ul className="mt-2 flex flex-col gap-1.5">
                {profile.credentials.map((cred) => (
                  <li key={cred.label} className="text-xs leading-snug text-ink">
                    <span className="font-semibold">{cred.label}</span>
                    {cred.issuer ? <span className="text-faint"> · {cred.issuer}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="flex flex-col gap-4">
            {profile.roles.map((role) => (
              <div
                key={`${role.role}-${role.org}`}
                className="flex items-baseline justify-between gap-4 border-t-2 border-hard pt-3"
              >
                <dt className="text-sm font-bold text-ink">
                  {role.org}
                  <span className="ml-2 font-normal text-muted">— {role.role}</span>
                </dt>
                <dd className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-faint">
                  {role.period}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
