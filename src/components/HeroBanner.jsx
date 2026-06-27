import Button from './Button';

function HeroBanner() {
  return (
    <section id="home" className="bg-primary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid md:grid-cols-2 gap-10 items-center">
        {/* Text */}
        <div className="text-center md:text-left">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            Fresh from the nursery
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink leading-tight">
            Bring nature home with our finest plants
          </h1>
          <p className="mt-4 text-muted text-sm sm:text-base max-w-md mx-auto md:mx-0">
            Hand-picked, healthy, and ready to thrive — explore plants that
            purify your air and brighten your space.
          </p>
          <div className="mt-7 flex justify-center md:justify-start gap-4">
            <Button variant="primary">Shop Collection</Button>
            <Button variant="outline">Learn More</Button>
          </div>
        </div>

        {/* Image */}
        <div className="order-first md:order-last">
          <img
            src="https://placehold.co/560x420/2E7D32/E8F5E9?text=Hero+Plant+Image"
            alt="Featured houseplant in a decorative pot"
            className="w-full h-auto rounded-card shadow-card"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
