import { useState, useEffect } from 'react'
import { Menu, X, Diamond } from 'lucide-react'

const navLinks = [
  { label: 'Accommodations', href: '#accommodations' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Casino', href: '#casino' },
  { label: 'Dining', href: '#dining' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-deep/95 backdrop-blur-md border-b border-gold/20 py-3 shadow-card'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2.5 group"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        >
          <div className="w-8 h-8 rounded-full border border-gold/60 flex items-center justify-center group-hover:border-gold transition-colors duration-300">
            <Diamond size={14} className="text-gold" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-base font-700 gold-text tracking-wide">
              Ince Bellim
            </span>
            <span className="text-cream/50 text-xs tracking-widest uppercase font-sans">
              Resorts
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="nav-link"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            onClick={() => handleNavClick('#accommodations')}
            className="btn-gold px-5 py-2.5 rounded text-sm font-sans tracking-wider"
          >
            Book Your Stay
          </button>
        </div>

        <button
          className="md:hidden text-cream/80 hover:text-gold transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-navy-deep/98 backdrop-blur-xl border-b border-gold/20 px-6 py-5 flex flex-col gap-5">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left nav-link text-base py-1"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#accommodations')}
            className="btn-gold px-5 py-3 rounded text-sm font-sans tracking-wider text-center mt-2"
          >
            Book Your Stay
          </button>
        </div>
      </div>
    </header>
  )
}
