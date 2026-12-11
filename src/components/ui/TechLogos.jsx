import { teachingStack } from '../../data/courses.js';
import { cn } from '../../utils/cn.js';

/** Logos of the languages and frameworks taught. `names` prints a label beside each. */
export default function TechLogos({ names = false, className = '' }) {
  return (
    <ul aria-label="Languages and frameworks taught" className={cn('flex flex-wrap gap-2', className)}>
      {teachingStack.map((tech) => (
        <li
          key={tech.name}
          title={names ? undefined : tech.name}
          className="inline-flex h-11 items-center gap-2 border-2 border-hard bg-surface px-2.5"
        >
          <img
            src={tech.logo}
            alt={names ? '' : tech.name}
            width="24"
            height="24"
            className="h-6 w-6 object-contain"
          />
          {names ? (
            <span className="pr-1 font-mono text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-ink">
              {tech.name}
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
