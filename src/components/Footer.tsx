import { Diamond, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react'

const footerLinks = {
  resort: [
    { label: 'Accommodations', href: '#accommodations' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Casino', href: '#casino' },
    { label: 'Dining', href: '#dining' },
  ],
  info: [
    { label: 'About Nash Resort', href: '#' },
    { label: 'Events & Promotions', href: '#' },
    { label: 'Loyalty Program', href: '#' },
    { label: 'Gift Cards', href: '#' },
  ],
  legal: [
    { label: 'Terms of Service', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
}

export default function Footer() {
  const scrollTo = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-navy-deep overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.5) 50%, transparent 100%)',
        }}
      />

      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(212,175,55,0.3) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-full border border-gold/50 flex items-center justify-center">
                <Diamond size={15} className="text-gold" />
              </div>
              <div>
                <div className="font-serif text-lg gold-text tracking-wide leading-tight">
                  Ince Bellim
                </div>
                <div className="font-sans text-xs text-cream/40 tracking-widest uppercase">
                  Resorts
                </div>
              </div>
            </div>

            <p className="font-serif text-xl text-cream/80 italic mb-2">Nash Resort</p>
            <p className="font-sans text-xs text-gold/60 tracking-widest uppercase mb-6">
              Where Style Meets Leisure
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-gold/60 mt-0.5 shrink-0" />
                <span className="font-sans text-sm text-cream/55 leading-relaxed">
                  Nash Resort Boulevard, Lakeside District
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-gold/60 shrink-0" />
                <span className="font-sans text-sm text-cream/55">+1 (800) 555-NASH</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-gold/60 shrink-0" />
                <span className="font-sans text-sm text-cream/55">reservations@nashresort.com</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-full border border-gold/25 flex items-center justify-center text-cream/50 hover:text-gold hover:border-gold/60 transition-all duration-300 hover:bg-gold/10"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-sans text-xs font-600 tracking-[0.25em] text-gold/80 uppercase mb-6">
              The Resort
            </h4>
            <ul className="space-y-3">
              {footerLinks.resort.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-sans text-sm text-cream/55 hover:text-gold transition-colors duration-250 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-600 tracking-[0.25em] text-gold/80 uppercase mb-6">
              Information
            </h4>
            <ul className="space-y-3">
              {footerLinks.info.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-sans text-sm text-cream/55 hover:text-gold transition-colors duration-250 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-600 tracking-[0.25em] text-gold/80 uppercase mb-6">
              Book Your Stay
            </h4>
            <p className="font-sans text-sm text-cream/55 leading-relaxed mb-6">
              Ready to experience Nash Resort? Reserve your exclusive adults-only retreat today.
            </p>
            <button
              onClick={() => scrollTo('#accommodations')}
              className="btn-gold w-full py-3 rounded text-xs font-sans tracking-widest uppercase mb-3"
            >
              Book Now
            </button>
            <button
              onClick={() => scrollTo('#amenities')}
              className="btn-outline-gold w-full py-3 rounded text-xs font-sans tracking-widest uppercase"
            >
              Learn More
            </button>
          </div>
        </div>

        <div
          className="h-px mb-8"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.25) 50%, transparent 100%)',
          }}
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <p className="font-sans text-xs text-cream/35 tracking-wide">
              Ince Bellim Resorts &copy; Copyright. All rights reserved.
            </p>
            <div className="hidden sm:block w-px h-3 bg-gold/20" />
            <div className="flex items-center gap-4">
              {footerLinks.legal.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="font-sans text-xs text-cream/35 hover:text-gold/70 transition-colors duration-250"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <p className="font-sans text-xs text-cream/25 tracking-wide">
            Powered by Convertri
          </p>
        </div>

        <div className="mt-6 text-center">
          <p className="font-sans text-xs text-cream/15 tracking-widest">
            holland casino &middot; casino &middot; casino nl &middot; nederland casino &middot; cazino
          </p>
        </div>
      </div>
    </footer>
  )
}
