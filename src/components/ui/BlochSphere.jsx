import { useEffect, useRef } from 'react';
import { cn } from '../../utils/cn.js';
import { prefersReducedMotion } from './Reveal.jsx';

// One qubit on the Bloch sphere: |0⟩ at the top, |1⟩ at the bottom, every
// other point a superposition. The state spins around the vertical axis (its
// phase) while drifting between the poles (its odds); the bars track
// P(0) = cos²(θ/2). Ideal and noise-free: a picture, not a simulator.

const C = 100; // centre of the 200 × 200 viewBox
const R = 70; // sphere radius
const LIFT = Math.sin(0.35); // the camera looks down ~20° onto the equator
const UPRIGHT = Math.cos(0.35);
const POLE = R * UPRIGHT;

const thetaAt = (t) => Math.PI / 2 - 1.15 * Math.cos(t / 2000 + 1.2); // ~12.6 s pole to pole and back
const phiAt = (t) => 0.8 + t / 800; // one turn every ~5 s

// Orthographic projection of the state vector and of its shadow on the equator.
function geometry(t) {
  const theta = thetaAt(t);
  const phi = phiAt(t);
  const x = Math.sin(theta) * Math.cos(phi);
  const y = Math.sin(theta) * Math.sin(phi);
  const z = Math.cos(theta);
  return {
    tipX: C + R * x,
    tipY: C - R * (z * UPRIGHT + y * LIFT),
    footY: C - R * y * LIFT,
    behind: z * LIFT - y * UPRIGHT < 0,
    p0: Math.cos(theta / 2) ** 2,
  };
}

const set = (el, attrs) => Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));

export default function BlochSphere({ className = '' }) {
  const root = useRef(null);
  const g = geometry(0);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const q = (name) => root.current.querySelector(`[data-q="${name}"]`);
    const [vector, tip, drop, shadow, bar0, bar1, odds0, odds1] = [
      'vector', 'tip', 'drop', 'shadow', 'bar0', 'bar1', 'odds0', 'odds1',
    ].map(q);
    const start = performance.now();
    let frame;

    // ponytail: keeps drawing while scrolled out of view (the browser pauses it
    // in background tabs). Gate on IntersectionObserver if it ever shows up in a profile.
    const draw = (now) => {
      const s = geometry(now - start);
      set(vector, { x2: s.tipX, y2: s.tipY });
      set(tip, { cx: s.tipX, cy: s.tipY, opacity: s.behind ? 0.55 : 1 });
      set(drop, { x1: s.tipX, y1: s.tipY, x2: s.tipX, y2: s.footY });
      set(shadow, { x2: s.tipX, y2: s.footY });
      bar0.style.transform = `scaleX(${s.p0})`;
      bar1.style.transform = `scaleX(${1 - s.p0})`;
      odds0.textContent = s.p0.toFixed(2);
      odds1.textContent = (1 - s.p0).toFixed(2);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <figure ref={root} className={cn('w-full', className)}>
      <svg
        viewBox="0 0 200 200"
        role="img"
        aria-label="Bloch sphere: one qubit's state drawn as an arrow, moving between |0⟩ at the top and |1⟩ at the bottom."
        className="block h-auto w-full"
      >
        <circle cx={C} cy={C} r={R} className="fill-none stroke-hard" strokeWidth="2" />
        {/* Back half of the equator dashed, front half solid. */}
        <path
          d={`M${C - R} ${C}A${R} ${R * LIFT} 0 0 1 ${C + R} ${C}`}
          className="fill-none stroke-faint"
          strokeDasharray="3 4"
        />
        <path
          d={`M${C - R} ${C}A${R} ${R * LIFT} 0 0 0 ${C + R} ${C}`}
          className="fill-none stroke-muted"
          strokeWidth="1.5"
        />
        <line x1={C} y1={C - POLE} x2={C} y2={C + POLE} className="stroke-faint" strokeDasharray="3 4" />
        <line x1={C - R} y1={C} x2={C + R} y2={C} className="stroke-faint" strokeDasharray="3 4" />
        <circle cx={C} cy={C - POLE} r="3" className="fill-hard" />
        <circle cx={C} cy={C + POLE} r="3" className="fill-hard" />
        <text x={C} y={C - POLE - 10} textAnchor="middle" fontSize="12" className="fill-muted font-mono">
          |0⟩
        </text>
        <text x={C} y={C + POLE + 20} textAnchor="middle" fontSize="12" className="fill-muted font-mono">
          |1⟩
        </text>
        <line data-q="shadow" x1={C} y1={C} x2={g.tipX} y2={g.footY} className="stroke-faint" strokeDasharray="2 3" />
        <line data-q="drop" x1={g.tipX} y1={g.tipY} x2={g.tipX} y2={g.footY} className="stroke-faint" strokeDasharray="2 3" />
        <line data-q="vector" x1={C} y1={C} x2={g.tipX} y2={g.tipY} className="stroke-ink" strokeWidth="2.5" strokeLinecap="round" />
        <circle
          data-q="tip"
          cx={g.tipX}
          cy={g.tipY}
          r="6"
          opacity={g.behind ? 0.55 : 1}
          className="fill-accent stroke-hard"
          strokeWidth="2"
        />
      </svg>

      {/* Hidden from assistive tech: the numbers change every frame. */}
      <dl aria-hidden="true" className="mt-3 grid gap-1.5 font-mono text-[0.6875rem] text-muted">
        {[
          ['0', g.p0],
          ['1', 1 - g.p0],
        ].map(([basis, p]) => (
          <div key={basis} className="grid grid-cols-[1.75rem_1fr_2.25rem] items-center gap-2">
            <dt>|{basis}⟩</dt>
            <dd className="h-2 border border-hard">
              <span
                data-q={`bar${basis}`}
                className="block h-full origin-left bg-accent"
                style={{ transform: `scaleX(${p})` }}
              />
            </dd>
            <dd data-q={`odds${basis}`} className="text-right tabular-nums">
              {p.toFixed(2)}
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
