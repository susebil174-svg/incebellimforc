import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Star } from 'lucide-react'

export default function Hero() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const scrollToNext = () => {
    const next = document.getElementById('accommodations')
    if (next) next.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/2869499/pexels-photo-2869499.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop')`,
        }}
      />

      <div className="absolute inset-0 bg-hero-overlay" />

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(212,175,55,0.15) 0%, transparent 60%)',
        }}
      />

      <div
        className={`relative z-10 text-center max-w-5xl mx-auto px-6 transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={10} className="text-gold fill-gold" />
            ))}
          </div>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        <p
          className={`font-serif text-lg md:text-xl text-gold tracking-[0.25em] uppercase mb-4 transition-all duration-700 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          Ince Bellim Resorts
        </p>

        <p
          className={`font-sans text-sm md:text-base text-cream/60 tracking-[0.3em] uppercase mb-8 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          Where Style Meets Leisure
        </p>

        <h1
          className={`font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream leading-tight mb-8 transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          Step into{' '}
          <span className="gold-text-shimmer block sm:inline">Nash Resort</span>
        </h1>

        <p
          className={`font-sans text-base md:text-lg text-cream/75 max-w-2xl mx-auto leading-relaxed mb-12 transition-all duration-700 delay-400 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          An exclusive adults-only retreat that combines modern comfort with lively
          entertainment. Tailored for travelers who value both relaxation and excitement,
          our resort showcases elegant stays, dynamic gaming, and delightful dining all
          in one place.
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <button
            onClick={() => {
              const el = document.getElementById('accommodations')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-gold px-8 py-4 rounded text-sm font-sans tracking-widest uppercase w-full sm:w-auto"
          >
            Book Your Stay
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('amenities')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-outline-gold px-8 py-4 rounded text-sm font-sans tracking-widest uppercase w-full sm:w-auto"
          >
            Explore the Resort
          </button>
        </div>
      </div>

      <button
        onClick={scrollToNext}
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-gold/60 hover:text-gold transition-all duration-300 hover:-translate-x-1/2 hover:translate-y-1 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        aria-label="Scroll down"
      >
        <ChevronDown size={32} className="animate-bounce" />
      </button>
    </section>
  )
}
