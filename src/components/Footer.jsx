const FOOTER_LINKS = [
  {
    heading: 'Shop',
    links: ['Trending Plants', 'Top Selling', 'O₂ Plants', 'Accessories'],
  },
  {
    heading: 'Company',
    links: ['About Us', 'Careers', 'Blog', 'Contact'],
  },
  {
    heading: 'Support',
    links: ['FAQs', 'Shipping', 'Returns', 'Plant Care Guide'],
  },
];

function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h3 className="font-display text-xl font-semibold mb-3">Plantify</h3>
          <p className="text-sm text-white/70">
            Quality plants delivered to your doorstep. Greener homes, happier lives.
          </p>
        </div>

        {FOOTER_LINKS.map((col) => (
          <div key={col.heading}>
            <h4 className="text-sm font-semibold uppercase tracking-wide mb-3 text-white/90">
              {col.heading}
            </h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="text-center text-xs text-white/60">
          © {new Date().getFullYear()} Plantify. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
