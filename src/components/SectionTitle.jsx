/**
 * Heading used at the top of every section.
 * eyebrow: small label above the heading (e.g. "OUR PRODUCTS")
 * align: 'left' | 'center'
 */
function SectionTitle({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'text-center';

  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto' : ''} ${alignment} mb-10`}>
      {eyebrow && (
        <span className="block text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-muted text-sm sm:text-base">{subtitle}</p>}
    </div>
  );
}

export default SectionTitle;
