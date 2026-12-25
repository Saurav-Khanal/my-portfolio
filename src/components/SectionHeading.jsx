/**
 * Section heading with a mono eyebrow label above the title.
 *
 * Props:
 *   eyebrow   — small uppercase label (e.g., "01 — About")
 *   title     — main heading text
 *   align     — "left" (default) or "center"
 *   id        — optional id (for aria-labelledby wiring)
 */
export default function SectionHeading({
  eyebrow,
  title,
  align = 'left',
  id,
}) {
  const isCenter = align === 'center';

  return (
    <div className={`mb-10 md:mb-12 ${isCenter ? 'text-center' : ''}`}>
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent2 mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-display text-3xl md:text-4xl font-bold text-white"
      >
        {title}
      </h2>
    </div>
  );
}