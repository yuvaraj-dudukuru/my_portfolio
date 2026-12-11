// Labs — experiments, prototypes and small research builds.
//
// Labs are deliberately lower-ceremony than Work: an experiment is allowed to be
// unfinished, and the entry says so. `status` drives the badge in the UI.
//   shipped   — running somewhere you can click
//   active    — being worked on now
//   planned   — intent only. No links, no claims. Shown as "Planned".
//   archived  — done with, kept for the record

export const labStatuses = {
  shipped: { label: 'Shipped', tone: 'positive' },
  active: { label: 'In progress', tone: 'accent' },
  planned: { label: 'Planned', tone: 'muted' },
  archived: { label: 'Archived', tone: 'muted' },
};

export const labs = [
  {
    slug: 'dieline-to-3d',
    index: '001',
    title: 'Dieline to 3D fold preview',
    status: 'shipped',
    date: '2026-07',
    summary:
      'Parses a 2D packaging dieline PDF, reconstructs the box geometry, and animates it folding into 3D in the browser.',
    body: [
      'Packaging artwork is designed flat. Whether it folds into the intended box is something people usually find out from a physical sample. This prototype reads the dieline directly: it extracts crease and cut geometry from an uploaded PDF, reconstructs the panel net, and plays the fold as a scrubbable animation.',
      'The interesting part is not the rendering — it is deciding which lines are creases, which are cuts, and how the resulting panels hinge relative to one another. Everything runs client-side; the PDF never leaves the browser.',
    ],
    tech: ['Three.js', 'Vite', 'Node.js', 'PDF parsing'],
    links: {
      demo: 'https://sivi-quant-labs-build-challenge.vercel.app',
      source: 'https://github.com/yuvaraj-dudukuru/SiviQuantLabs_Build_Challenge',
    },
  },
  {
    slug: '3d-sofa-configurator',
    index: '002',
    title: '3D sofa configurator',
    status: 'shipped',
    date: '2026-08',
    summary:
      'Real-time WebGL product configurator: assemble a modular sofa from components and swap materials on the fly.',
    body: [
      'A modular furniture configurator built to work out how far a browser can be pushed on real-time product visualisation. Components — backs, seats, arms — snap together with expansion indicators showing where a piece can extend, and materials are grouped so a leather or metal swap applies consistently across every part that should change.',
      'Most of the work sits in the asset pipeline rather than the renderer: naming conventions on the 3D models drive which material group a surface belongs to, which keeps adding a new component a data change instead of a code change.',
    ],
    tech: ['Three.js', 'WebGL', 'JavaScript'],
    links: {
      demo: 'https://3-d-sofa-configurator-omega.vercel.app',
      source: 'https://github.com/yuvaraj-dudukuru/3D-sofa-configurator',
    },
  },
  {
    slug: 'verifiable-certificates',
    index: '003',
    title: 'Tamper-evident certificates',
    status: 'active',
    date: '2026-07',
    summary:
      'HMAC-signed training certificates with QR codes that resolve to a public verification endpoint.',
    body: [
      'A certificate is only worth anything if a third party can check it. This build signs each certificate number with an HMAC and encodes it into a QR code that resolves to a public verify page, which answers with one of four states: valid, revoked, tampered, or not found.',
      'The original spec round-tripped through several services to render a PDF. The implementation collapses that: the app posts directly to the render service with a bearer token and gets the PDF back. Fewer hops, fewer places for a signature to be re-derived incorrectly.',
      'Phase one (signing, QR generation, certificate-number parsing) is done. The public verification page and API are in progress; the render service and admin panel are not started.',
    ],
    tech: ['Next.js 14', 'Supabase / Postgres RLS', 'Upstash Redis', 'HMAC', 'Vitest'],
    links: {
      demo: '',
      source: 'https://github.com/yuvaraj-dudukuru/qr_certificate_auto_NGO',
    },
  },
  {
    slug: 'quantum-computing',
    index: '004',
    title: 'Advanced quantum computing',
    status: 'active',
    // The earliest dated mention: the now page of 16 September 2026.
    date: '2026-09',
    summary:
      'Study notes on the advanced half of quantum computing: entanglement, the algorithms where quantum wins, error correction, and a live qubit on the Bloch sphere.',
    // Renders the animated <BlochSphere> above the write-up.
    visual: 'bloch',
    body: [
      'A classical bit is 0 or 1. A qubit can sit in a superposition of both, and measuring it forces a choice, with odds set by the state. The figure above is the standard picture of a single qubit, the Bloch sphere: |0⟩ at the top, |1⟩ at the bottom, every other point a superposition. Spinning around the vertical axis changes only the phase; tilting towards a pole changes the odds, which the bars track.',
      'Superposition on its own is not the advantage. Quantum algorithms are arranged so that the amplitudes of wrong answers cancel and right ones reinforce, which is interference, and entangled qubits share a state that cannot be described one qubit at a time. That combination is what gives Grover’s search its square-root speed-up and lets Shor’s algorithm factor large numbers, which is why RSA would not survive a large enough fault-tolerant machine.',
      'No such machine exists yet. Today’s qubits are noisy: they lose their state quickly and every gate adds error. So the advanced material is mostly about working within that: variational algorithms such as VQE and QAOA, which pair a short quantum circuit with a classical optimiser, and error-correcting codes such as the surface code, which spread one reliable logical qubit across many physical ones.',
      'These are study notes, not a product. The figure is one ideal, noise-free qubit drawn in the browser. A worked circuit and a comparison against the classical equivalent will go here when they are worth showing.',
    ],
    tech: [],
    links: { demo: '', source: '' },
  },
];

export function getLab(slug) {
  return labs.find((item) => item.slug === slug) ?? null;
}

export default labs;
