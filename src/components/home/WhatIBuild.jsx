import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { capabilities } from '../../data/capabilities.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import Tag from '../ui/Tag.jsx';

// Connects each capability statement to a real shipped artefact so claims
// resolve immediately into verifiable proof (Information Scent + Authority).
const PROOF_LINKS = {
  'ai-systems': { label: 'Proof: Career Co-Pilot', to: '/work/career-co-pilot' },
  'product-engineering': { label: 'Proof: Lumora Space LMS', to: '/work/lumora-lms' },
  automation: { label: 'Proof: WhatsApp Platform', to: '/work/whatsapp-automation' },
  teaching: { label: 'Explore: Live cohorts', to: '/learn' },
};

export default function WhatIBuild() {
  return (
    <section className="section shell" aria-labelledby="what-i-build">
      <SectionHeader
        id="what-i-build"
        index="02"
        label="What I build"
        title="Four things, one practice"
        description="These overlap on purpose. The teaching is better because of the building, and the building is clearer because it has to be explained."
      />

      <div className="mt-12 grid gap-0.5 overflow-hidden border-2 border-hard bg-hard sm:grid-cols-2">
        {capabilities.map((capability, i) => {
          const proof = PROOF_LINKS[capability.id];
          return (
            <Reveal
              key={capability.id}
              delay={i * 60}
              className="flex flex-col justify-between bg-bg p-6 transition-colors hover:bg-bg-subtle sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="label">[ {capability.index} ]</p>
                  {proof ? (
                    // 44px tall hit area (it was ~16px): this is the claim-to-proof
                    // jump, the single most valuable click in the section.
                    <Link
                      to={proof.to}
                      className="group -my-3 inline-flex min-h-[44px] items-center gap-1.5 border-b-2 border-transparent font-mono text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-accent-text transition-colors hover:border-accent hover:text-ink"
                    >
                      {proof.label}
                      <ArrowRight
                        className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ) : null}
                </div>

                <h3 className="mt-4 text-lg font-extrabold uppercase tracking-tight text-ink">
                  {capability.title}
                </h3>
                <p className="prose-body mt-3 text-[0.9375rem]">{capability.description}</p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                {capability.tools.map((tool) => (
                  <li key={tool}>
                    <Tag>{tool}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
