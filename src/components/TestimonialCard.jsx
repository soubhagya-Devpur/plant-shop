/**
 * testimonial: { name, role, rating, quote, avatar }
 */
function TestimonialCard({ testimonial }) {
  const { name, role, rating, quote, avatar } = testimonial;

  return (
    <div className="bg-white rounded-card shadow-card p-6 flex flex-col h-full">
      {/* Stars */}
      <div className="flex gap-0.5 mb-3" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={`w-4 h-4 ${i < rating ? 'fill-accent' : 'fill-gray-200'}`}
          >
            <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.8L10 14.77l-5.21 2.75 1-5.8-4.21-4.1 5.82-.85L10 1.5z" />
          </svg>
        ))}
      </div>

      <p className="text-sm text-ink flex-1">&ldquo;{quote}&rdquo;</p>

      <div className="mt-5 flex items-center gap-3">
        <img
          src={avatar}
          alt={name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-ink">{name}</p>
          <p className="text-xs text-muted">{role}</p>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
