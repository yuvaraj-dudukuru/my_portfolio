import { Suspense, lazy, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import IntroCurtain, { shouldShowIntro } from './components/IntroCurtain.jsx';
import Footer from './components/layout/Footer.jsx';
import Header from './components/layout/Header.jsx';
import RouteManager from './components/layout/RouteManager.jsx';
import { ToastViewport } from './context/ToastContext.jsx';
import { navLinks } from './data/navigation.js';
import Home from './pages/Home.jsx';

// Home ships in the main bundle because it is the landing page. Everything else
// is split per route, so a visitor reading a case study never downloads the
// course pages or the contact form's dependencies.
const About = lazy(() => import('./pages/About.jsx'));
const ArticleDetail = lazy(() => import('./pages/ArticleDetail.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const CourseDetail = lazy(() => import('./pages/CourseDetail.jsx'));
const LabDetail = lazy(() => import('./pages/LabDetail.jsx'));
const Labs = lazy(() => import('./pages/Labs.jsx'));
const Learn = lazy(() => import('./pages/Learn.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const Now = lazy(() => import('./pages/Now.jsx'));
const Work = lazy(() => import('./pages/Work.jsx'));
const WorkDetail = lazy(() => import('./pages/WorkDetail.jsx'));
const Writing = lazy(() => import('./pages/Writing.jsx'));

const Cookies = lazy(() => import('./pages/legal/Cookies.jsx'));
const Privacy = lazy(() => import('./pages/legal/Privacy.jsx'));
const RefundPolicy = lazy(() => import('./pages/legal/RefundPolicy.jsx'));
const Terms = lazy(() => import('./pages/legal/Terms.jsx'));

// Reserves the header offset and page height so a chunk load does not collapse
// the layout and shift what is already painted.
function RouteFallback() {
  return (
    <div className="shell min-h-[70vh] pt-32" aria-busy="true">
      <span className="sr-only">Loading page</span>
      <div className="h-6 w-28 border-2 border-hard bg-surface" />
      <div className="mt-6 h-12 w-2/3 max-w-xl border-2 border-hard bg-surface" />
      <div className="mt-4 h-5 w-1/2 max-w-md border-2 border-hard bg-surface" />
    </div>
  );
}

// Position in the nav order: home first, a detail page just after its index,
// anything off-nav (legal, 404) last. Drives which way a new page slides in.
function rank(pathname) {
  if (pathname === '/') return -1;
  const i = navLinks.findIndex((l) => pathname === l.to || pathname.startsWith(`${l.to}/`));
  if (i === -1) return navLinks.length;
  return pathname === navLinks[i].to ? i : i + 0.5;
}

// Forward in the nav slides in from the right, back slides in from the left.
function useRouteDirection(pathname) {
  const prev = useRef(pathname);
  const dir = useRef(1);
  if (prev.current !== pathname) {
    dir.current = rank(pathname) >= rank(prev.current) ? 1 : -1;
    prev.current = pathname;
  }
  return dir.current;
}

export default function App() {
  const { pathname } = useLocation();
  const [showIntro, setShowIntro] = useState(() => shouldShowIntro(pathname));
  const dir = useRouteDirection(pathname);

  return (
    <>
      {showIntro ? <IntroCurtain onDone={() => setShowIntro(false)} /> : null}

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:inline-flex focus:h-11 focus:items-center focus:border-2 focus:border-hard focus:bg-accent focus:px-4 focus:text-sm focus:font-bold focus:uppercase focus:text-accent-ink"
      >
        Skip to content
      </a>

      <RouteManager />

      <Header />

      <div className="app-shell">
        <main id="main" tabIndex={-1} className="focus:outline-none">
          <div key={pathname} className="page-enter" style={{ '--dir': dir }}>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/work" element={<Work />} />
                <Route path="/work/:slug" element={<WorkDetail />} />

                <Route path="/labs" element={<Labs />} />
                <Route path="/labs/:slug" element={<LabDetail />} />

                <Route path="/learn" element={<Learn />} />
                <Route path="/learn/:slug" element={<CourseDetail />} />

                <Route path="/writing" element={<Writing />} />
                <Route path="/writing/:slug" element={<ArticleDetail />} />

                <Route path="/now" element={<Now />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/refund-policy" element={<RefundPolicy />} />
                <Route path="/cookies" element={<Cookies />} />

                {/* Legacy single-page anchors kept alive so old links do not 404. */}
                <Route path="/projects" element={<Navigate to="/work" replace />} />
                <Route path="/training" element={<Navigate to="/learn" replace />} />
                <Route path="/services" element={<Navigate to="/learn" replace />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
        </main>

        <Footer />
      </div>

      <ToastViewport />
    </>
  );
}
