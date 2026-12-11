import { Menu, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../../data/navigation.js';
import { profile } from '../../data/profile.js';
import Button from '../ui/Button.jsx';
import EmailLink from '../ui/EmailLink.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const FOCUSABLE = 'a[href], button:not([disabled])';

const DETAIL_PREFIXES = ['/work/', '/learn/', '/labs/', '/writing/'];

// Layout effect in the browser (measure before paint), plain effect on the
// server render used by the smoke test.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  const panelRef = useRef(null);
  const triggerRef = useRef(null);
  const navRef = useRef(null);
  const prevPillLeft = useRef(null);
  const [pill, setPill] = useState(null);
  const showReadingBar = DETAIL_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  // Track scroll elevation and detail-route reading progress (Figure/Ground + Zeigarnik).
  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY || 0;
      setScrolled(y > 12);

      if (!showReadingBar) {
        setProgress(0);
        return;
      }
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, Math.round((y / docHeight) * 100))) : 0);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [showReadingBar, pathname]);

  // The active-route block slides between links instead of jumping. Measured
  // from the link NavLink marks aria-current; re-measured on resize (fonts
  // loading, breakpoint changes) without animating.
  useIsoLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;
    const place = (animate) => {
      const link = nav.querySelector('a[aria-current="page"]');
      if (!link || !link.offsetWidth) {
        prevPillLeft.current = null;
        setPill(null);
        return;
      }
      const left = link.offsetLeft;
      const right = nav.clientWidth - left - link.offsetWidth;
      const dir = animate && prevPillLeft.current !== null ? Math.sign(left - prevPillLeft.current) : 0;
      prevPillLeft.current = left;
      setPill({ left, right, dir });
    };
    place(true);
    // Skip the observer's initial call: re-placing with dir 0 would drop the
    // transition class and cancel the slide that place(true) just started.
    let initial = true;
    const observer = new ResizeObserver(() => {
      if (initial) initial = false;
      else place(false);
    });
    observer.observe(nav);
    return () => observer.disconnect();
  }, [pathname]);

  // Close the sheet on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // While the sheet is open: lock scroll, trap focus inside it, close on Escape,
  // and hand focus back to the trigger afterwards.
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector(FOCUSABLE)?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;

      const nodes = Array.from(panelRef.current?.querySelectorAll(FOCUSABLE) ?? []);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // The active route is a filled block, not a tinted label: "where am I" should
  // be readable at a glance and without relying on colour alone (it is also the
  // only item with a solid border). The block itself is the sliding pill; the
  // link keeps the fill only until the pill has been measured.
  const linkClass = ({ isActive }) =>
    [
      'relative z-[1] inline-flex h-9 items-center border-2 px-3 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.12em] transition-colors duration-300',
      isActive
        ? `text-accent-ink ${pill ? 'border-transparent' : 'border-hard bg-accent'}`
        : 'border-transparent text-ink hover:border-hard hover:bg-surface',
    ].join(' ');

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b-2 border-hard bg-bg transition-shadow duration-150 ${
        scrolled && !open ? 'shadow-nb-sm' : ''
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between gap-4" aria-label="Primary">
        {/* Home is not in the nav list, so the wordmark carries its own active
            state — otherwise no item is marked on "/" and the header stops
            answering "where am I". */}
        <NavLink
          to="/"
          end
          className="group flex items-center gap-3"
          aria-label={`${profile.name} — home`}
        >
          {({ isActive }) => (
            <>
              <span className="flex h-9 w-9 items-center justify-center border-2 border-hard bg-accent font-mono text-xs font-bold text-accent-ink">
                {profile.monogram}
              </span>
              <span
                className={`hidden text-sm font-bold uppercase tracking-tight text-ink sm:block ${
                  isActive ? 'border-b-2 border-accent' : 'border-b-2 border-transparent'
                }`}
              >
                {profile.name}
              </span>
            </>
          )}
        </NavLink>

        <ul ref={navRef} className="relative hidden items-center gap-1 lg:flex">
          {pill ? (
            <li
              aria-hidden="true"
              className={`nav-pill border-2 border-hard bg-accent shadow-nb-sm ${
                pill.dir > 0 ? 'to-right' : pill.dir < 0 ? 'to-left' : ''
              }`}
              style={{ left: pill.left, right: pill.right }}
            />
          ) : null}
          {navLinks.map((link) => (
            <li key={link.id}>
              <NavLink to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button to="/contact" size="sm" className="hidden sm:inline-flex">
            Contact
          </Button>
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="nb-press inline-flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-hard bg-surface text-ink shadow-nb-sm lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation: a full sheet with large targets, not a squeezed
          desktop menu. Rendered only when open so nothing is focusable behind. */}
      {open ? (
        <div
          id="mobile-nav"
          ref={panelRef}
          className="fixed inset-x-0 bottom-0 top-16 z-40 animate-sheet-in overflow-y-auto border-t-2 border-hard bg-bg lg:hidden"
        >
          <div className="shell flex min-h-full flex-col py-6">
            <ul className="flex flex-col gap-3">
              {navLinks.map((link, i) => (
                <li
                  key={link.id}
                  className="animate-reveal-up"
                  style={{ animationDelay: `${60 + i * 40}ms` }}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      [
                        'nb-press flex items-center gap-4 border-2 border-hard px-4 py-4 text-2xl font-extrabold uppercase tracking-tight shadow-nb',
                        isActive ? 'bg-accent text-accent-ink' : 'bg-surface text-ink',
                      ].join(' ')
                    }
                  >
                    <span className="font-mono text-[0.6875rem] font-bold tracking-[0.14em] opacity-60">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-4">
              <Button to="/contact" size="lg" className="w-full">
                Get in touch
              </Button>
              <EmailLink
                className="py-2 text-center font-mono text-xs uppercase tracking-[0.12em] text-faint transition-colors hover:text-ink"
                fallbackLabel="Email"
              />
            </div>
          </div>
        </div>
      ) : null}

      {showReadingBar && progress > 0 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-2px] h-[3px] bg-transparent"
        >
          <div
            className="h-full bg-accent transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      ) : null}
    </header>
  );
}
