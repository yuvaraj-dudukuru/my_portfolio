import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'yuvarajdevs_intro_seen';
const LINES = ['Build.', 'Learn.', 'Explore.'];

// Timeline ported from design/opening (GSAP fadeOut), as CSS transitions in
// index.css (.intro-*). If those durations change, change these:
//   0.0s  button lifts out, lines drop out of their masks (1s)
//   1.0s  accent wipe sweeps up the screen (2s)
//   1.4s  cyan wipe follows (2s)
//   2.0s  the stage itself lifts away (2s)
const REVEAL_MS = 2400; // second wipe fully covers: start the page's own entrance
const EXIT_MS = 4000; // stage is off-screen: unmount

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Has this browser session already seen the intro?
 *
 * sessionStorage, not localStorage: once per session is memorable, once per
 * device forever means the owner never sees their own front door again.
 * Storage can throw in private mode, in which case we simply do not show it.
 * It never renders on a deep link — landing on /work from a search result
 * should not be interrupted by a front door.
 */
export function shouldShowIntro(pathname) {
  if (typeof window === 'undefined' || pathname !== '/') return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    /* storage blocked — the intro just shows again next visit */
  }
}

/**
 * Full-screen opening: three lines rise out of masks one after another, then
 * ENTER sends two colour wipes up the screen and lifts the stage away.
 *
 * While it is up, html.intro-open pauses every entrance animation inside
 * #main, so the hero plays its own entrance as it is uncovered rather than
 * behind the curtain. Escape / "Skip intro" leave immediately, focus is
 * trapped while it is up, and reduced motion skips the choreography.
 */
export default function IntroCurtain({ onDone }) {
  // idle -> in (lines rise) -> out (exit timeline)
  const [phase, setPhase] = useState('idle');
  const enterRef = useRef(null);
  const timers = useRef([]);

  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    root.classList.add('intro-open');
    enterRef.current?.focus();

    // Two frames so the masked start position paints before the lines rise.
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => setPhase((p) => (p === 'idle' ? 'in' : p)));
    });

    return () => {
      cancelAnimationFrame(raf);
      timers.current.forEach(clearTimeout);
      document.body.style.overflow = previousOverflow;
      root.classList.remove('intro-open');
    };
  }, []);

  const finish = () => {
    onDone?.();
    // Hand focus to the page rather than dropping it on <body>.
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  const dismiss = (immediate = false) => {
    if (phase === 'out') return;
    markSeen();

    if (immediate || prefersReducedMotion()) {
      finish();
      return;
    }

    setPhase('out');
    document.body.style.overflow = '';
    timers.current.push(
      setTimeout(() => document.documentElement.classList.remove('intro-open'), REVEAL_MS),
      setTimeout(finish, EXIT_MS),
    );
  };

  // Escape is the universal "let me out"; Tab is trapped between the two
  // controls so focus cannot wander behind the curtain.
  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dismiss(true);
    }
    if (event.key === 'Tab') {
      const nodes = Array.from(event.currentTarget.querySelectorAll('button:not([disabled])'));
      if (nodes.length < 2) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      onKeyDown={onKeyDown}
      data-phase={phase}
      className="intro fixed inset-0 z-[100] overflow-hidden"
    >
      <div className="intro-stage absolute inset-0 flex flex-col items-center justify-center bg-bg px-5 text-center">
        <p className="intro-fade label">[ yuvarajdevs.tech ]</p>

        <h2
          id="intro-title"
          className="mt-6 text-display-lg font-extrabold uppercase leading-[1.05] tracking-tight text-ink"
        >
          {LINES.map((line, i) => (
            <span key={line} className="intro-mask block overflow-hidden">
              <span
                className={`intro-line inline-block ${i === LINES.length - 1 ? 'text-accent-text' : ''}`}
                style={{ '--i': i }}
              >
                {line}
              </span>
            </span>
          ))}
        </h2>

        <div className="intro-fade mt-10 flex flex-col items-center">
          <button
            ref={enterRef}
            type="button"
            onClick={() => dismiss()}
            className="intro-btn relative isolate inline-flex h-14 min-w-[13rem] cursor-crosshair items-center justify-center overflow-hidden border-2 border-hard px-8 font-mono text-xs font-extrabold uppercase tracking-[0.5em] text-ink"
          >
            Enter
          </button>

          <button
            type="button"
            onClick={() => dismiss(true)}
            className="mt-5 cursor-pointer border-b-2 border-transparent pb-0.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted transition-colors hover:border-hard hover:text-ink"
          >
            Skip intro
          </button>
        </div>
      </div>

      <div aria-hidden="true" className="intro-wipe intro-wipe-1 absolute inset-0 border-y-2 border-hard bg-accent" />
      <div aria-hidden="true" className="intro-wipe intro-wipe-2 absolute inset-0 border-y-2 border-hard bg-cyan" />
    </div>
  );
}
