import { ArrowRight, Check, Compass, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/cards/CourseCard.jsx';
import Button from '../components/ui/Button.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import StatusBadge from '../components/ui/StatusBadge.jsx';
import TechLogos from '../components/ui/TechLogos.jsx';
import WhatsAppLink from '../components/ui/WhatsAppLink.jsx';
import { courseFaq, courses, getCourse, mentoring, paths } from '../data/courses.js';
import { profile } from '../data/profile.js';
import Seo from '../seo/Seo.jsx';
import { pageMeta } from '../seo/routes.js';

const principles = [
  {
    title: 'Live, not pre-recorded',
    body: 'Sessions are online and interactive. You write code during them and ask questions while you are stuck, not three days later in a comment thread.',
  },
  {
    title: 'Built around a project',
    body: 'Every programme ends in something that runs, chosen with you. That is the deliverable — the curriculum exists to get you there.',
  },
  {
    title: 'Reviewed line by line',
    body: 'Your code gets read properly. Most of the useful learning happens in that review, not in the lecture.',
  },
];

// Decision-reduction helper (Hick's Law + Recognition Over Recall): maps a
// learner's immediate goal to the single most appropriate course or mentoring.
const STARTING_GOALS = [
  {
    id: 'all',
    label: 'Show all options',
    targetSlug: null,
    reason: null,
  },
  {
    id: 'beginner-python',
    label: 'New to coding',
    targetSlug: 'python-mastery',
    reason:
      'Start with Python Mastery (PY-101): assumes zero prior programming and ends in 4 weeks with an automation or data project you wrote yourself.',
    cta: 'Open Python Mastery',
    to: '/learn/python-mastery',
  },
  {
    id: 'ai-ml',
    label: 'Know Python, want AI/ML',
    targetSlug: 'ai-data-science-foundations',
    reason:
      'Start with AI & Data Science Foundations (AI-201): goes from Pandas & scikit-learn evaluation to a deployed end-to-end model.',
    cta: 'Open AI & Data Science',
    to: '/learn/ai-data-science-foundations',
  },
  {
    id: 'web',
    label: 'Build & ship web apps',
    targetSlug: 'web-development',
    reason:
      'Start with Web Development (WEB-101): covers semantic HTML, JavaScript, React, API integration and deploying a live application.',
    cta: 'Open Web Development',
    to: '/learn/web-development',
  },
  {
    id: 'mentoring',
    label: 'Help with my codebase',
    targetSlug: 'mentoring',
    reason:
      'Choose 1:1 Mentoring: line-by-line code review, debugging, or final-year project guidance scheduled around your own timeline.',
    cta: 'Jump to 1:1 Mentoring',
    to: '#mentoring-title',
  },
];

export default function Learn() {
  const [goalId, setGoalId] = useState('all');
  const activeGoal = STARTING_GOALS.find((goal) => goal.id === goalId) ?? STARTING_GOALS[0];

  return (
    <>
      <Seo
        title={pageMeta.learn.title}
        description={pageMeta.learn.description}
        path={pageMeta.learn.path}
      />

      <PageHeader
        label="Learn"
        title="Learn to build the things on the rest of this site"
        lede="Live, online, project-based programmes in Python, AI and data science, and web development, with Java, Spring Boot, C, C++ and JavaScript taught too — by someone who is still shipping production code, not reciting a syllabus."
        meta={
          <>
            <span className="font-mono text-[0.6875rem] text-faint">
              Enquiring carries zero payment commitment
            </span>
            <span className="font-mono text-[0.6875rem] text-faint">
              Dates &amp; setup confirmed before you enrol
            </span>
          </>
        }
        actions={
          <>
            <Button href="#courses" size="lg">
              Browse courses
            </Button>
            <Button to="/contact" size="lg" variant="secondary">
              Ask a question
            </Button>
          </>
        }
      />

      <section id="courses" className="shell scroll-mt-24 pb-4 pt-6" aria-labelledby="courses-title">
        <h2 id="courses-title" className="sr-only">
          Courses
        </h2>

        {/* Guided decision selector — collapses choice paralysis across 4 courses + mentoring. */}
        <div className="mb-8 border-2 border-hard bg-bg-subtle p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Compass className="h-4 w-4 text-accent-text" aria-hidden="true" />
            <p className="label text-ink">Where should I start?</p>
          </div>
          <div
            role="group"
            aria-label="Filter recommendation by your goal"
            className="mt-4 flex flex-wrap gap-2.5"
          >
            {STARTING_GOALS.map((goal) => {
              const isSelected = goal.id === goalId;
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => setGoalId(goal.id)}
                  aria-pressed={isSelected}
                  className={`nb-press-sm h-11 cursor-pointer border-2 border-hard px-3.5 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.1em] shadow-nb-sm ${
                    isSelected ? 'bg-accent text-accent-ink' : 'bg-surface text-ink'
                  }`}
                >
                  {goal.label}
                </button>
              );
            })}
          </div>

          {activeGoal.reason ? (
            <div
              className="mt-5 flex flex-col gap-4 border-t-2 border-hard pt-4 sm:flex-row sm:items-center sm:justify-between"
              role="status"
            >
              <p className="prose-body text-sm text-ink">{activeGoal.reason}</p>
              {activeGoal.to.startsWith('#') ? (
                <Button href={activeGoal.to} size="sm" className="self-start sm:self-auto">
                  {activeGoal.cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              ) : (
                <Button to={activeGoal.to} size="sm" className="self-start sm:self-auto">
                  {activeGoal.cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              )}
            </div>
          ) : null}
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {courses.map((course, i) => (
            <Reveal key={course.slug} delay={i * 50} className="h-full">
              <CourseCard
                course={course}
                highlighted={activeGoal.targetSlug === course.slug}
              />
            </Reveal>
          ))}
        </div>

        <Reveal
          id="languages"
          className="mt-8 scroll-mt-24 border-2 border-hard bg-bg-subtle p-5 sm:p-6"
        >
          <p className="label text-ink">Languages taught</p>
          <p className="prose-body mt-3 max-w-prose text-sm">
            The courses above cover Python, AI/ML and web development. Java, full-stack Java with
            Spring Boot, C, C++ and JavaScript are taught too. They have no course pages yet, so ask
            and you will get the current syllabus and dates.
          </p>
          <TechLogos names className="mt-5" />
          <Button to="/contact" size="sm" variant="secondary" className="mt-6">
            Ask about a syllabus
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </Reveal>
      </section>

      <section className="section shell" aria-labelledby="paths-title">
        <SectionHeader
          id="paths-title"
          index="01"
          label="Learning paths"
          title="Sequences, not a catalogue"
          description="A path is the order I would actually teach these in. Stages that do not exist yet are marked — a path with gaps is more useful than a path that pretends it has none."
        />

        <div className="mt-12 flex flex-col gap-12">
          {paths.map((path) => (
            <Reveal key={path.slug} id={path.slug} as="article" className="scroll-mt-24">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b-2 border-hard pb-5">
                <h3 className="text-display-sm font-extrabold uppercase tracking-tight text-ink">
                  {path.title}
                </h3>
                <p className="font-mono text-[0.6875rem] text-faint">
                  {path.steps.filter((step) => step.course).length} of {path.steps.length} stages
                  available
                </p>
              </div>
              <p className="prose-body mt-5 max-w-prose">{path.summary}</p>

              <ol className="mt-8 grid gap-0.5 overflow-hidden border-2 border-hard bg-hard sm:grid-cols-2 lg:grid-cols-3">
                {path.steps.map((step, i) => {
                  const course = step.course ? getCourse(step.course) : null;
                  const available = Boolean(course);
                  return (
                    <li key={`${path.slug}-${step.title}`} className="bg-bg p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[0.6875rem] text-faint">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {available ? (
                          <Check className="h-3.5 w-3.5 text-positive" aria-hidden="true" />
                        ) : (
                          <Plus className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
                        )}
                      </div>
                      <p className="mt-3 text-sm font-medium text-ink">{step.title}</p>
                      {available ? (
                        <Link
                          to={`/learn/${course.slug}`}
                          className="mt-2 inline-flex items-center gap-1.5 rounded font-mono text-[0.6875rem] text-muted transition-colors hover:text-accent-text"
                        >
                          {course.code}
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      ) : (
                        <p className="mt-2 font-mono text-[0.6875rem] leading-relaxed text-faint">
                          {step.note ?? 'Planned'}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section border-y-2 border-hard bg-bg-subtle" aria-labelledby="how-title">
        <div className="shell">
          <SectionHeader
            id="how-title"
            index="02"
            label="How it works"
            title="Three things that do not change"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {principles.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 60} className="border-t-2 border-hard pt-5">
                <h3 className="text-base font-semibold text-ink">{principle.title}</h3>
                <p className="prose-body mt-3 text-[0.9375rem]">{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" aria-labelledby="mentoring-title">
        <SectionHeader
          id="mentoring-title"
          index="03"
          label="1:1"
          title={mentoring.title}
          description={mentoring.tagline}
        />

        <Reveal className="card mt-12 flex flex-col gap-8 p-7 md:flex-row md:items-center md:justify-between sm:p-8">
          <ul className="flex flex-col gap-3">
            {mentoring.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 flex-col gap-3">
            <StatusBadge tone="positive">Taking enquiries</StatusBadge>
            <Button to={`/contact?subject=${encodeURIComponent(mentoring.enrollSubject)}`}>
              Enquire about mentoring
            </Button>
          </div>
        </Reveal>
      </section>

      <section className="section shell" aria-labelledby="faq-title">
        <SectionHeader id="faq-title" index="04" label="FAQ" title="Before you ask" />

        <Reveal className="mt-12 max-w-3xl overflow-hidden rounded border-2 border-hard">
          {courseFaq.map((entry, i) => (
            <details
              key={entry.q}
              className={`group bg-bg ${i ? 'border-t-2 border-hard' : ''}`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-medium text-ink transition-colors hover:bg-surface-hover">
                {entry.q}
                <Plus
                  className="h-4 w-4 shrink-0 text-faint transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="prose-body px-5 pb-5 text-[0.9375rem]">{entry.a}</p>
            </details>
          ))}
        </Reveal>

        <Reveal className="mt-8 border-2 border-hard bg-surface p-6 shadow-nb sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="label text-accent-text">Still deciding?</p>
              <p className="mt-2 text-base font-bold text-ink">
                Tell me what you want to build and I will point you at the right track.
              </p>
              <p className="prose-body mt-1 text-sm">
                Or tell you directly if none of these are the right fit — taught by {profile.name} ({profile.location}).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/contact" size="md">
                Ask before enrolling
              </Button>
              <WhatsAppLink className="nb-press-sm inline-flex h-11 items-center justify-center border-2 border-hard bg-bg px-4 text-sm font-bold uppercase tracking-[0.04em] text-ink shadow-nb-sm" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
