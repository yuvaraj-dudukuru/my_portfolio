import { Link } from 'react-router-dom';
import { now } from '../../data/now.js';
import BlochSphere from '../ui/BlochSphere.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import TechLogos from '../ui/TechLogos.jsx';

const updated = new Date(now.updatedAt).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const ITEM = 'text-sm font-medium leading-snug text-ink';
const LINK = `${ITEM} transition-colors hover:text-accent-text`;

export default function CurrentFocus({ index = '05' }) {
  return (
    <section className="section shell" aria-labelledby="current-focus">
      <SectionHeader
        id="current-focus"
        index={index}
        label="Current focus"
        title="Where the time is going"
        description={`Four strands, honestly weighted. Last updated ${updated}.`}
        action={{ label: 'Full now page', to: '/now' }}
      />

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {now.sections.map((section, i) => (
          <Reveal key={section.id} delay={i * 50} className="border-t-2 border-hard pt-5">
            <h3 className="label">{section.label}</h3>
            <ul className="mt-4 flex flex-col gap-4">
              {section.items.map((item) => (
                <li key={item.title}>
                  {item.href.startsWith('http') ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                      {item.title}
                    </a>
                  ) : item.href ? (
                    <Link to={item.href} className={LINK}>
                      {item.title}
                    </Link>
                  ) : (
                    <span className={ITEM}>{item.title}</span>
                  )}
                </li>
              ))}
            </ul>
            {section.id === 'learning' ? <BlochSphere className="mt-6 max-w-44" /> : null}
            {section.id === 'teaching' ? <TechLogos className="mt-6" /> : null}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
