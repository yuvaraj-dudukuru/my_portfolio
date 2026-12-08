import { Check, Loader2, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { courses, mentoring } from '../data/courses.js';
import { useToast } from '../context/ToastContext.jsx';
import Button from './ui/Button.jsx';
import WhatsAppLink from './ui/WhatsAppLink.jsx';

// Options are derived from the course data, so every "enquire" CTA on the site
// lands on a subject that actually exists in this list.
const SUBJECT_OPTIONS = [
  'Engineering work or collaboration',
  ...courses.map((course) => course.enrollSubject),
  mentoring.enrollSubject,
  'Internship',
  'Something else',
];

const SHORT_LABELS = {
  'Engineering work or collaboration': 'Engineering / Collaboration',
  'Python Training Inquiry': 'Python Mastery',
  'AI & ML Training Inquiry': 'AI & Data Science',
  'Web Development Training Inquiry': 'Web Development',
  'LLM Engineering — notify me': 'LLM Engineering (Notify)',
  '1:1 Mentoring Session': '1:1 Mentoring',
  Internship: 'Internship',
  'Something else': 'Something else',
};

const TOPIC_GUIDANCE = {
  'Engineering work or collaboration': {
    placeholder: 'What are you building, what timeline are you working with, and is there an existing repo or spec?',
    hint: 'Share scope, goals, and timeline so I can give a concrete reply.',
  },
  '1:1 Mentoring Session': {
    placeholder: 'Link the codebase, concept, or project milestone you want help with.',
    hint: 'Include your current skill level and preferred time slots (IST).',
  },
  Internship: {
    placeholder: 'Tell me about the team, engineering problems you work on, and the duration.',
    hint: 'Links to the role or product are helpful.',
  },
};

const DEFAULT_GUIDANCE = {
  placeholder: 'What are you building, or what would you like to learn?',
  hint: 'Context helps. Your background, goals, or preferred cohort timing.',
};

const EMPTY = { name: '', email: '', subject: '', message: '' };

const inputClass = (hasError) =>
  [
    'mt-2 w-full border-2 bg-bg px-3.5 py-3 text-sm font-medium text-ink transition-colors',
    'placeholder:font-normal placeholder:text-faint',
    hasError ? 'border-critical' : 'border-hard hover:bg-surface',
  ].join(' ');

function Field({ id, label, rightMeta, error, hint, as = 'input', ...rest }) {
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null]
    .filter(Boolean)
    .join(' ');

  const shared = {
    id,
    name: id,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': describedBy || undefined,
    className: inputClass(Boolean(error)),
    ...rest,
  };

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="label">
          {label}
        </label>
        {rightMeta}
      </div>

      {as === 'textarea' ? (
        <textarea {...shared} rows={6} className={`${shared.className} min-h-[9rem] resize-y`} />
      ) : (
        <input {...shared} />
      )}

      {hint ? (
        <p id={`${id}-hint`} className="mt-2 text-xs text-faint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-xs font-medium text-critical">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactForm() {
  const { push } = useToast();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const formRef = useRef(null);
  const honeypotRef = useRef(null);

  // Course and mentoring CTAs link here with ?subject=…; honour it only when it
  // matches a real option so the value cannot be used to inject arbitrary text.
  useEffect(() => {
    const requested = searchParams.get('subject');
    if (requested && SUBJECT_OPTIONS.includes(requested)) {
      setForm((current) => ({ ...current, subject: requested }));
    }
  }, [searchParams]);

  const update = (field) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => (current[field] ? { ...current, [field]: null } : current));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell me who you are.';
    if (!form.email.trim()) {
      next.email = 'I need an address to reply to.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'That does not look like an email address.';
    }
    if (!form.subject) next.subject = 'Pick the closest topic.';
    if (form.message.trim().length < 10) {
      next.message = 'A sentence or two, so I can give you a useful reply.';
    }
    setErrors(next);
    return next;
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    // Bots fill hidden fields; people do not.
    if (honeypotRef.current?.value) return;

    const found = validate();
    if (Object.keys(found).length) {
      const firstField = ['subject', 'name', 'email', 'message'].find((key) => found[key]);
      const selector = firstField === 'subject' ? '#subject button' : `#${firstField}`;
      formRef.current?.querySelector(selector)?.focus();
      return;
    }

    setStatus('sending');

    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } =
      import.meta.env;

    try {
      if (VITE_EMAILJS_SERVICE_ID && VITE_EMAILJS_TEMPLATE_ID && VITE_EMAILJS_PUBLIC_KEY) {
        // Loaded on submit rather than on page load: the SDK is dead weight for
        // everyone who never sends a message.
        const { default: emailjs } = await import('@emailjs/browser');
        await emailjs.send(
          VITE_EMAILJS_SERVICE_ID,
          VITE_EMAILJS_TEMPLATE_ID,
          {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
          },
          VITE_EMAILJS_PUBLIC_KEY,
        );
      } else {
        // eslint-disable-next-line no-console
        console.warn(
          '[contact] EmailJS environment variables missing — the message was NOT sent. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY.',
        );
        throw new Error('Email delivery is not configured.');
      }

      setStatus('sent');
      setForm(EMPTY);
      push({
        tone: 'success',
        title: 'Message sent',
        description: 'I usually reply within a day or two.',
      });
    } catch (error) {
      setStatus('idle');
      // eslint-disable-next-line no-console
      console.error('[contact] send failed', error);
      push({
        tone: 'error',
        title: 'That did not send',
        description: 'Try again in a moment, or message me on WhatsApp — the link is beside this form.',
      });
    }
  };

  if (status === 'sent') {
    return (
      <div className="card p-7 shadow-nb sm:p-8" role="status">
        <p className="label text-positive">[ Delivered ]</p>
        <p className="mt-4 text-display-sm font-extrabold uppercase tracking-tight text-ink">
          Thanks — your message arrived.
        </p>
        <p className="prose-body mt-3">
          No automated drip or ticket queue — it went straight to my inbox.
        </p>

        <ol className="mt-6 grid gap-3 border-t-2 border-hard pt-5 sm:grid-cols-3">
          <li className="border-2 border-hard bg-bg-subtle p-3.5">
            <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] text-accent-text">
              01 · Read
            </span>
            <p className="mt-1 text-xs font-semibold text-ink">I read every message personally.</p>
          </li>
          <li className="border-2 border-hard bg-bg-subtle p-3.5">
            <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] text-accent-text">
              02 · Reply
            </span>
            <p className="mt-1 text-xs font-semibold text-ink">Expect a reply within 1–2 days.</p>
          </li>
          <li className="border-2 border-hard bg-bg-subtle p-3.5">
            <span className="font-mono text-[0.625rem] font-bold uppercase tracking-[0.14em] text-accent-text">
              03 · Urgent?
            </span>
            <p className="mt-1 text-xs font-semibold text-ink">
              Message via{' '}
              <WhatsAppLink className="link-underline text-ink" />.
            </p>
          </li>
        </ol>

        <Button variant="secondary" className="mt-7" onClick={() => setStatus('idle')}>
          Send another message
        </Button>
      </div>
    );
  }

  const guidance =
    TOPIC_GUIDANCE[form.subject] ??
    (form.subject.includes('Training') || form.subject.includes('notify')
      ? {
          placeholder: 'Share your current coding background and what you want to build in the course.',
          hint: 'I will reply with upcoming cohort dates, setup notes, and next steps — zero obligation.',
        }
      : DEFAULT_GUIDANCE);

  const messageLen = form.message.trim().length;
  const messageReady = messageLen >= 10;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="card flex flex-col gap-6 p-6 shadow-nb sm:p-8"
      aria-labelledby="contact-form-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="contact-form-title" className="label">
          Send a message
        </h2>
        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-faint">
          Replies within 1–2 days
        </span>
      </div>

      {/* Recognition Over Recall: tactile 1-click topic chips instead of a hidden dropdown. */}
      <div>
        <span id="subject-label" className="label">
          Topic
        </span>
        <div
          id="subject"
          role="radiogroup"
          aria-labelledby="subject-label"
          aria-invalid={errors.subject ? 'true' : undefined}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          className="mt-2.5 flex flex-wrap gap-2"
        >
          {SUBJECT_OPTIONS.map((option) => {
            const selected = form.subject === option;
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  setForm((current) => ({ ...current, subject: option }));
                  setErrors((current) => (current.subject ? { ...current, subject: null } : current));
                }}
                className={`nb-press-sm inline-flex h-10 cursor-pointer items-center gap-1.5 border-2 border-hard px-3 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.06em] shadow-nb-sm ${
                  selected ? 'bg-accent text-accent-ink' : 'bg-surface text-ink'
                }`}
              >
                {selected ? <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
                {SHORT_LABELS[option] ?? option}
              </button>
            );
          })}
        </div>
        {errors.subject ? (
          <p id="subject-error" className="mt-2 text-xs font-medium text-critical">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          value={form.name}
          onChange={update('name')}
          error={errors.name}
          autoComplete="name"
          placeholder="Your name"
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={update('email')}
          error={errors.email}
          autoComplete="email"
          placeholder="you@example.com"
        />
      </div>

      <Field
        id="message"
        label="Message"
        as="textarea"
        value={form.message}
        onChange={update('message')}
        error={errors.message}
        placeholder={guidance.placeholder}
        hint={guidance.hint}
        rightMeta={
          <span
            className={`font-mono text-[0.6875rem] uppercase tracking-[0.08em] ${
              messageReady ? 'text-positive' : 'text-faint'
            }`}
          >
            {messageReady ? 'Ready' : `${messageLen}/10 min chars`}
          </span>
        }
      />

      {/* Honeypot: off-screen and hidden from assistive tech, not display:none,
          so naive bots still fill it. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" ref={honeypotRef} />
      </div>

      {/* Said before the button, not after it: what happens to the four fields
          above, and where the full answer lives. No marketing checkbox here —
          there is no list to join, so there is nothing to bundle. */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-hard pt-6">
        <p className="max-w-sm text-xs leading-relaxed text-faint">
          Your name, email and message are used only to reply to you, and are never added to a
          mailing list.{' '}
          <Link to="/privacy" className="link-underline text-muted">
            Privacy policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send message
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
