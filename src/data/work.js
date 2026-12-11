// Engineering case studies.
//
// Content rules for this file:
//  - Every architectural and stack claim is taken from the actual repository.
//  - `results` holds outcomes that can be pointed at (a deployed URL, a shipped
//    capability). It never holds invented usage, revenue or performance numbers.
//  - `caseStudyStatus: 'in-progress'` tells the UI to say so plainly instead of
//    padding a thin case study with filler.
//  - `kind: 'study'` is a breakdown of someone else's build. Its claims come from
//    their published case study, the media is theirs, and `credit` says so on
//    the page. It renders `sections` (blocks of text and media) instead of the
//    problem/approach/architecture fields.

export const workDomains = ['All', 'AI/ML', 'Product', 'Automation', 'Study'];

const IGLOO = '/case-studies/igloo';

export const work = [
  {
    slug: 'career-co-pilot',
    index: '001',
    title: 'Career Co-Pilot',
    oneLiner:
      'An AI career advisor that turns a resume into an explainable four-week learning roadmap.',
    year: '2025',
    status: 'MVP',
    domains: ['AI/ML'],
    role: 'Solo — product, backend, frontend, prompt design',
    context: 'Built for the Google Cloud Gen AI Exchange Hackathon.',
    stack: [
      'Google Gemini API',
      'Cloud Functions (Node.js)',
      'Firestore',
      'Firebase Auth',
      'JavaScript',
    ],
    problem:
      'Career guidance is either expensive or generic. A student who wants to move into a specific role gets told to "learn Python" without a sequence, a scope, or any way of telling why that advice was given to them and not to someone else. Handing the whole decision to a language model does not fix that — it replaces vague advice with confident advice you still cannot audit.',
    approach: [
      'Extract skills from an uploaded resume and score them against a target role using a deterministic cosine-similarity match, so the gap analysis is reproducible and inspectable.',
      'Use Gemini for the parts that genuinely need language — explaining the gap, sequencing the work, and answering follow-up questions — rather than for the ranking itself.',
      'Render the result as a concrete four-week plan with weekly breakdowns instead of an open-ended list of topics.',
    ],
    architecture: [
      {
        layer: 'Client',
        detail: 'Vanilla JavaScript on Firebase Hosting; no framework runtime to ship.',
      },
      {
        layer: 'API',
        detail: 'Google Cloud Functions (Node.js) with JSON validation on every input.',
      },
      {
        layer: 'Data',
        detail: 'Firestore, with security rules scoping every document to the owning user UID.',
      },
      {
        layer: 'Model',
        detail: 'Google Gemini API, wrapped in retry and error-handling logic.',
      },
      { layer: 'Auth', detail: 'Firebase Auth with Google Sign-In.' },
    ],
    decisions: [
      {
        title: 'Deterministic matching, generative explanation',
        body: 'Skill matching runs on cosine similarity, not on the model. The same resume and the same target role always produce the same gap. The model writes the plan around that result. This keeps the recommendation auditable, and means a bad generation degrades the explanation rather than the ranking.',
      },
      {
        title: 'Personal characteristics are never inputs',
        body: 'Recommendations are computed from skills and stated goals only. That removes an obvious route to biased output rather than trying to correct for it after the fact.',
      },
      {
        title: 'Deletion as a first-class path',
        body: 'Complete user-data deletion was built alongside the write paths rather than bolted on. Resumes are sensitive documents, and the storage model has to assume people will want them gone.',
      },
    ],
    challenges: [
      'Keeping a non-deterministic model inside a product that has to feel repeatable — solved by moving the decision out of the model and leaving it the language.',
      'Validating unstructured resume input and failing cleanly, without rejecting people whose formatting happens to be unusual.',
    ],
    results: [
      'Working MVP: resume upload, skill extraction, radar-chart gap visualisation, a four-week plan, and a guidance chat.',
      'Data model and security rules built for per-user isolation and complete deletion from day one.',
    ],
    links: {
      github: 'https://github.com/yuvaraj-dudukuru/career_co-pilot',
      live: '',
    },
    caseStudyStatus: 'published',
    featured: true,
  },
  {
    slug: 'whatsapp-automation',
    index: '002',
    title: 'WhatsApp Automation Platform',
    oneLiner:
      'A queue-backed campaign platform for outbound WhatsApp messaging and AI-assisted follow-ups.',
    year: '2025',
    status: 'In development',
    domains: ['Automation', 'Product'],
    role: 'Solo — architecture, backend, frontend, infrastructure',
    context: 'Built to replace manual sales follow-up with something that could run unattended.',
    stack: [
      'TypeScript',
      'Node.js / Express',
      'PostgreSQL / Prisma',
      'BullMQ / Redis',
      'Next.js 14',
      'Docker Compose',
    ],
    problem:
      'Outbound follow-up on WhatsApp does not scale by hand, and it does not scale by brute force either. Send too fast or too uniformly and the number gets flagged. The hard part is not sending messages; it is pacing a campaign across hours, surviving restarts, and knowing what actually went out.',
    approach: [
      'Put every outbound message on a durable queue instead of sending inline, so pacing, retries and restarts become properties of the infrastructure rather than of a running script.',
      'Model contacts, campaigns and templates relationally, so a campaign can be inspected and resumed rather than replayed blindly.',
      'Add generative assistance where it saves real time — drafting messages, suggesting replies, reading sentiment — and keep it out of the delivery path.',
    ],
    architecture: [
      {
        layer: 'Web',
        detail: 'Next.js 14 (App Router) dashboard with Tailwind and shadcn/ui.',
      },
      {
        layer: 'API',
        detail: 'Express + TypeScript service with JWT multi-user authentication.',
      },
      {
        layer: 'Queue',
        detail: 'BullMQ on Redis, with per-message delay windows to pace a campaign.',
      },
      {
        layer: 'Data',
        detail: 'PostgreSQL via Prisma, with migrations checked into the repository.',
      },
      {
        layer: 'Delivery',
        detail: 'Venom-bot headless browser engine driving the WhatsApp session.',
      },
      {
        layer: 'Local infra',
        detail: 'Docker Compose for PostgreSQL and Redis, so a clone boots in one command.',
      },
    ],
    decisions: [
      {
        title: 'A queue, not a loop',
        body: 'Dispatch runs through BullMQ rather than an in-process loop. That buys retries, backoff, visibility into what is pending, and survival across process restarts — none of which a script that sleeps between sends can give you.',
      },
      {
        title: 'Deliberate, non-uniform pacing',
        body: 'Delays are applied between sends to keep traffic in a human range. Bulk messaging that ignores pacing works exactly once before the account is restricted, which makes raw throughput the wrong thing to optimise for.',
      },
      {
        title: 'One repository, one type boundary',
        body: 'API and web live in a single repository with TypeScript on both sides, so a change to the campaign model surfaces as a compile error in the dashboard instead of a runtime bug in production.',
      },
    ],
    challenges: [
      'Keeping a headless browser session alive and recoverable is the fragile part of the system; the queue exists partly so that a dropped session is a retry rather than a lost campaign.',
      'Balancing throughput against deliverability, where the correct answer is almost always "slower".',
    ],
    results: [
      'Campaign scheduling, contact tagging, templating and monitoring working end to end.',
      'Reproducible local environment: Docker Compose plus Prisma migrations.',
    ],
    links: {
      github: 'https://github.com/yuvaraj-dudukuru/WhatsApp_Automation',
      live: '',
    },
    caseStudyStatus: 'published',
    featured: true,
  },
  {
    slug: 'lumora-lms',
    index: '003',
    title: 'Lumora Space LMS',
    oneLiner:
      'The learning platform behind Lumora Space — course delivery, enrolment and progress tracking.',
    year: '2026',
    status: 'Live',
    domains: ['Product'],
    role: 'Founder — product direction and engineering',
    context: 'The delivery layer for my own teaching, rather than a product built for someone else.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker', 'Vercel'],
    problem:
      'Teaching through a mix of documents, chat threads and video links puts all of the coordination cost on the student. Course structure, progress and materials needed to live in one place I control, so the curriculum can change without rebuilding how it is delivered.',
    approach: [
      'Build on Next.js with a typed data layer, so course structure is modelled once and reused across enrolment, delivery and progress views.',
      'Keep the schema in Prisma with migrations in the repository, so the curriculum model can evolve safely as programmes change.',
      'Ship continuously to Vercel, with Docker Compose for local parity.',
    ],
    architecture: [
      {
        layer: 'App',
        detail: 'Next.js with TypeScript; server-rendered course and enrolment views.',
      },
      { layer: 'Data', detail: 'Prisma schema and migrations over PostgreSQL.' },
      { layer: 'Deploy', detail: 'Vercel, with Docker Compose for local development parity.' },
    ],
    decisions: [
      {
        title: 'Own the delivery layer',
        body: 'Renting a generic course platform means the course has to fit the platform. Owning it means the platform can follow how the programmes actually run — cohorts, live sessions and project reviews, rather than a library of pre-recorded modules.',
      },
    ],
    challenges: [],
    results: ['Deployed and running at lumora-space-lms.vercel.app.'],
    links: {
      github: 'https://github.com/yuvaraj-dudukuru/LumoraSpace_LMS',
      live: 'https://lumora-space-lms.vercel.app',
    },
    // The repo is real and deployed, but the written case study is still thin.
    // Say so, rather than padding it out.
    caseStudyStatus: 'in-progress',
    featured: true,
  },
  {
    slug: 'igloo-inc',
    kind: 'study',
    index: '004',
    title: 'Igloo Inc.',
    oneLiner:
      'A teardown of the Igloo Inc. landing page by Abeto and Bureaux: real-time WebGL, procedurally grown ice and particle volumes on a three-section site.',
    year: '2026',
    status: 'Study',
    domains: ['Study'],
    role: 'Study — site built by Abeto with Bureaux',
    context:
      'Landing page for Igloo Inc., the parent company of Pudgy Penguins. Designed and built by Abeto in collaboration with Bureaux.',
    credit:
      'Igloo Inc. was designed and built by Abeto, in collaboration with Bureaux. This is my breakdown of their published case study, and every video and GIF on this page is their work.',
    stack: ['Three.js', 'Svelte', 'GSAP', 'Vite', 'three-mesh-bvh', 'Houdini', 'Blender'],
    sections: [
      {
        id: 'brief',
        title: 'The brief',
        blocks: [
          {
            type: 'p',
            text: "Igloo Inc. is the parent company of Pudgy Penguins. Its landing page was designed and built by Abeto, a small studio of technical artists, in collaboration with the agency Bureaux. The job was to present Igloo's portfolio of projects through scroll-driven navigation that stayed on brand.",
          },
          {
            type: 'p',
            text: 'The constraint that shaped everything: the page has only three sections. With that little content, the scroll itself has to hold attention, so most of the engineering went into interaction rather than into more pages.',
          },
        ],
      },
      {
        id: 'process',
        title: 'Process',
        blocks: [
          {
            type: 'p',
            text: "Bureaux handed over moodboards, some of its own renders and 3D assets, and a content outline. Abeto's first concepts were deliberately rough: grey mockups and sketches that pinned down the user journey, the key interactions and the navigation before any surface detail.",
          },
          {
            type: 'p',
            text: 'Where a static frame could not explain an idea, they made previs: quick, untextured animated renders used purely to get everyone agreeing on motion before production started.',
          },
          {
            type: 'video',
            src: `${IGLOO}/previs-tunnels.mp4`,
            width: 1280,
            height: 720,
            caption: 'Previs for the tunnel sequence: untextured, made to agree on motion.',
          },
        ],
      },
      {
        id: 'design',
        title: 'Building in the browser',
        blocks: [
          {
            type: 'p',
            text: "Instead of a design-then-build handoff, code and 3D art were developed together, in the browser. Abeto's in-house tooling hot-reloads shaders, textures and models, so options get tried and compared in the real renderer rather than imagined from a mockup.",
          },
          {
            type: 'p',
            text: 'The side effect is that performance is measured the whole way through. Smoothness on low-end devices was tuned during development, not audited at the end.',
          },
          {
            type: 'video',
            src: `${IGLOO}/scene-transition.mp4`,
            width: 1920,
            height: 982,
            caption:
              'The scene transition: chromatic aberration, a technical displacement and a frost effect.',
          },
          {
            type: 'p',
            text: 'Chromatic aberration turned up while experimenting with that transition. It suited the look well enough to be carried into other elements and materials: a style decision that came out of the build, not the mockup.',
          },
        ],
      },
      {
        id: 'intro',
        title: 'Intro animation',
        blocks: [
          {
            type: 'p',
            text: 'Opening on an outdoor, snowy scene risked feeling at odds with a brand that wants to read as future-facing. The answer was a tech-flavoured intro that sets the tone before the landscape appears.',
          },
          {
            type: 'p',
            text: 'It is animated in-engine with code and custom shaders and rendered in real time, not shipped as a video. That keeps the download small, holds the style consistent with the rest of the site, stays sharp at any resolution, and lets edits show up immediately instead of after a render queue.',
          },
          {
            type: 'video',
            src: `${IGLOO}/intro-animation.mp4`,
            width: 1920,
            height: 1080,
            caption: 'The real-time intro, handing off directly into the main experience.',
          },
        ],
      },
      {
        id: 'ice',
        title: 'Procedural ice',
        blocks: [
          {
            type: 'p',
            text: 'Each portfolio project is shown as an object frozen inside a block of ice. The first plan reused one block for all of them, but in prototyping the projects blurred together while scrolling, so every project got its own block.',
          },
          {
            type: 'p',
            text: 'More projects could be added later, so hand-modelling each block was a liability. Abeto wrote an algorithm that imitates ice crystals growing inside a container: pick a base volume such as a cube or a cylinder, then grow a detailed ice structure inside it.',
          },
          {
            type: 'images',
            items: [
              {
                src: `${IGLOO}/ice-block-01.gif`,
                width: 720,
                height: 720,
                alt: 'A procedurally grown ice structure, rotating.',
              },
              {
                src: `${IGLOO}/ice-block-02.gif`,
                width: 720,
                height: 720,
                alt: 'A second ice structure grown from a different base shape, rotating.',
              },
            ],
            caption: 'Ice blocks grown by the procedural algorithm.',
          },
          {
            type: 'p',
            text: 'The trade-off is the interesting part. A procedural setup costs real time up front and only pays back through reuse. A tight deadline plus an open-ended number of future blocks is what tipped it here.',
          },
        ],
      },
      {
        id: 'particles',
        title: 'Interactive particles',
        blocks: [
          {
            type: 'p',
            text: 'The links section is a particle simulation that re-forms into a different model for each external link.',
          },
          {
            type: 'p',
            text: 'The hard part was getting volume data into a browser cheaply. The usual game-development approach stores a volume as stacks of image slices, which makes for heavy textures. Abeto built its own exporter from VDB into a browser-friendly format, added a compression step, and ended up with files smaller than a typical website image.',
          },
          {
            type: 'p',
            text: 'On top of that data sits the simulation: particles swirl between shapes, change colour with their speed and glow while they transition. Bureaux supplied music and sound effects, synced to the particle motion.',
          },
          {
            type: 'video',
            src: `${IGLOO}/volume-interaction.mp4`,
            width: 1920,
            height: 982,
            caption: 'Particles re-forming between volumes as the selected link changes.',
          },
        ],
      },
      {
        id: 'ui',
        title: 'UI in WebGL',
        blocks: [
          {
            type: 'p',
            text: 'Partway through development the interface itself moved into WebGL, driven by two text effects.',
          },
          {
            type: 'list',
            items: [
              {
                term: 'Glitches',
                text: 'trivial in a shader at no real performance cost. The HTML/CSS versions lean on clipping and masking, which get expensive.',
              },
              {
                term: 'Text scrambles',
                text: 'in the DOM, every character swap makes the browser recalculate styles, which hurts on long text and complex layouts. In WebGL a letter changes by shifting its offset in an SDF font texture.',
              },
            ],
          },
          {
            type: 'quote',
            text: 'Implementing UI in WebGL can unlock a range of high-performance effects.',
            cite: 'Abeto',
          },
          {
            type: 'video',
            src: `${IGLOO}/text-effects.mp4`,
            width: 1920,
            height: 982,
            caption: 'UI text effects, tuned live in the browser.',
          },
        ],
      },
      {
        id: 'tools',
        title: 'Tools',
        blocks: [
          {
            type: 'list',
            items: [
              { term: '3D and textures', text: 'Houdini, Blender.' },
              { term: 'UI design', text: 'Figma, Photoshop, Affinity Photo.' },
              {
                term: 'Code',
                text: 'Three.js, three-mesh-bvh, Svelte, GSAP, Vite, vanilla JavaScript.',
              },
              { term: 'Sound', text: 'DaVinci Resolve.' },
            ],
          },
          {
            type: 'p',
            text: "Around those sit Abeto's own tools and per-project builds, such as the volume exporter and a fluid simulation, plus custom geometry exporters and staged texture loading and shader compilation, split between the first load and the background to keep that first load short.",
          },
        ],
      },
      {
        id: 'takeaways',
        title: 'Takeaways',
        blocks: [
          {
            type: 'list',
            items: [
              {
                term: 'Prototype in the medium you ship',
                text: 'building in the browser made performance a constant measurement instead of a final audit.',
              },
              {
                term: 'Pick the rendering layer by what the effect costs',
                text: 'glitch and scramble are cheap in a shader and expensive in the DOM, so the UI moved.',
              },
              {
                term: 'Procedural tools earn their setup time through reuse',
                text: 'an unknown number of future ice blocks is what justified one here.',
              },
              {
                term: 'Real-time beats pre-rendered',
                text: 'when an asset has to stay small, sharp at every resolution and easy to change. The intro is all three.',
              },
            ],
          },
        ],
      },
    ],
    links: {
      github: '',
      live: 'https://www.igloo.inc',
      original: 'https://www.awwwards.com/igloo-inc-case-study.html',
    },
    caseStudyStatus: 'published',
    featured: false,
  },
];

export function getWork(slug) {
  return work.find((item) => item.slug === slug) ?? null;
}

export const featuredWork = work.filter((item) => item.featured);

export default work;
