import { ArrowRight, ArrowUpRight, GraduationCap, Mail } from 'lucide-react';
import { cn } from '../../utils/cn.js';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile.js';
import EmailLink from '../ui/EmailLink.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import WhatsAppLink from '../ui/WhatsAppLink.jsx';

// Two audiences, two destinations, one section. Recruiters and collaborators go
// left; students go right. Neither path is buried behind the other.
const routes = [
  {
    to: '/contact',
    icon: Mail,
    label: 'Work together',
    description:
      'Engineering work, collaboration, internships, or a question about something on this site.',
    action: 'Start a conversation',
    // The default path. It gets the accent shadow and accent action text so
    // the eye lands on it first (von Restorff); the student path stays a full,
    // equal-sized card so it is never hidden, just not the default.
    primary: true,
  },
  {
    to: '/learn',
    icon: GraduationCap,
    label: 'Learn with me',
    description:
      'Live cohorts in Python, AI and data science, and web development, plus 1:1 mentoring.',
    action: 'See courses',
  },
];

const DIRECT_CLASS =
  'nb-press-sm inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border-2 border-hard bg-surface px-3.5 font-mono text-xs font-bold text-ink shadow-nb-sm';

export default function ContactCta() {
  return (
    <section className="section shell" aria-labelledby="contact-cta">
      <SectionHeader
        id="contact-cta"
        index="08"
        label="Contact"
        title="Two ways in"
        description={`Based in ${profile.location}. I read everything that arrives and reply to what I can.`}
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {routes.map((route, i) => (
          <Reveal key={route.to} delay={i * 70} className="h-full">
            <Link
              to={route.to}
              className={cn(
                'card-interactive group flex h-full flex-col p-7 sm:p-8',
                route.primary && 'shadow-nb-accent hover:shadow-nb-accent-lg',
              )}
            >
              <route.icon
                className={cn('h-5 w-5', route.primary ? 'text-accent-text' : 'text-faint')}
                aria-hidden="true"
              />
              <h3 className="mt-6 text-display-sm font-extrabold uppercase tracking-tight text-ink">
                {route.label}
              </h3>
              <p className="prose-body mt-3 flex-1 text-[0.9375rem]">{route.description}</p>
              <span
                className={cn(
                  'mt-8 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.12em] transition-colors',
                  route.primary
                    ? 'text-accent-text group-hover:text-ink'
                    : 'text-muted group-hover:text-accent-text',
                )}
              >
                {route.action}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      {/* Zero-form shortcuts for people who already know what they want:
          direct channels plus the résumé, each a full 44px target rather than a
          line of small print. */}
      <Reveal className="mt-8 flex flex-wrap items-center gap-3">
        <span className="label mr-1 w-full sm:w-auto">Or directly</span>
        <EmailLink className={DIRECT_CLASS} fallbackLabel="Email" />
        <WhatsAppLink className={DIRECT_CLASS} showNumber />
        <a href={profile.resumeUrl} className={DIRECT_CLASS}>
          Résumé (PDF)
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  );
}
