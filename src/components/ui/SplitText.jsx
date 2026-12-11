import { Fragment } from 'react';

/**
 * Heading text whose letters rise one by one (see .split-ch in motion.css).
 * Screen readers get the plain string; the per-letter spans are hidden from
 * them. Words stay unbreakable so a line never wraps mid-word. `start` offsets
 * the stagger when one heading is split across several pieces.
 * Anything that is not a plain string is rendered untouched.
 */
export default function SplitText({ text, start = 0 }) {
  if (typeof text !== 'string') return text;

  let n = start;
  const words = text.split(' ').map((word) => [...word].map((ch) => ({ ch, c: n++ })));

  return (
    <>
      <span className="sr-only">{text}</span>
      {/* Long titles stagger faster so the last letter lands within ~0.6s. */}
      <span aria-hidden="true" style={{ '--step': `${Math.min(22, 600 / n)}ms` }}>
        {words.map((chars, w) => (
          <Fragment key={chars[0]?.c ?? `w${w}`}>
            {w > 0 ? ' ' : null}
            <span className="split-word">
              {chars.map(({ ch, c }) => (
                <span key={c} className="split-ch" style={{ '--c': c }}>
                  {ch}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
