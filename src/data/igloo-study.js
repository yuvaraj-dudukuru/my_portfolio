// Igloo Inc. study. See the `kind: 'study'` notes at the top of work.js.

const IGLOO = '/case-studies/igloo';

export default {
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
    'Igloo Inc. was designed and built by Abeto, in collaboration with Bureaux. This is my breakdown of their published case study, and every image, video and GIF on this page is their work.',
  stack: ['Three.js', 'Svelte', 'GSAP', 'Vite', 'three-mesh-bvh', 'Houdini', 'Blender'],
  sections: [
    {
      id: 'brief',
      title: 'The brief',
      blocks: [
        {
          type: 'images',
          items: [
            {
              src: `${IGLOO}/site-hero.webp`,
              width: 1920,
              height: 930,
              alt: 'The Igloo Inc. landing page: a glowing igloo in a misty, snowy mountain landscape.',
            },
          ],
          caption: 'The finished Igloo Inc. landing page.',
        },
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
          type: 'images',
          items: [
            {
              src: `${IGLOO}/concept-igloo.webp`,
              width: 1920,
              height: 1080,
              alt: 'Early grey concept of the igloo page, with blocks lifting out of the dome.',
            },
            {
              src: `${IGLOO}/concept-project.webp`,
              width: 1920,
              height: 1080,
              alt: 'Early concept of a project page: a penguin frozen in an ice block behind large type.',
            },
          ],
          caption: 'Early concepts for the igloo and project pages.',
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
        {
          type: 'images',
          items: [
            {
              src: `${IGLOO}/ice-block-final.webp`,
              width: 1920,
              height: 1080,
              alt: 'A final ice block with the Pudgy Penguins project frozen inside, labelled PORTFOLIO_CO_01.',
            },
          ],
          caption: 'One of the final ice blocks, rendered in the browser.',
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
          text: 'The hard part was getting volume data into a browser cheaply. The usual game-development approach stores a volume as stacks of image slices, which makes for heavy textures.',
        },
        {
          type: 'images',
          items: [
            {
              src: `${IGLOO}/volume-slices.webp`,
              width: 512,
              height: 512,
              alt: 'A grid of greyscale slices through a 3D volume, packed into one image.',
            },
          ],
          caption: 'The usual approach: a volume encoded as a grid of image slices.',
        },
        {
          type: 'p',
          text: 'Abeto built its own exporter from VDB into a browser-friendly format, added a compression step, and ended up with files smaller than a typical website image.',
        },
        {
          type: 'images',
          items: [
            {
              src: `${IGLOO}/volume-previs.webp`,
              width: 1920,
              height: 804,
              alt: 'An X-shaped volume shown two ways: as scattered particles, and as voxels inside a bounding box.',
            },
          ],
          caption: 'A volume previewed in the 3D software before export.',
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
  },
  caseStudyStatus: 'published',
  featured: false,
};
