import { useEffect, useRef, useState } from 'react'
import { Dice5, UtensilsCrossed, Sparkles, Waves, Music2, Wine } from 'lucide-react'

const amenities = [
  {
    icon: Dice5,
    title: 'Casino & Gaming',
    description:
      'World-class gaming floors with classic table games, slots, and exclusive private rooms for high-stakes play.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Fine Dining',
    description:
      'Award-winning restaurants helmed by acclaimed chefs, offering curated menus and extraordinary culinary experiences.',
  },
  {
    icon: Sparkles,
    title: 'Spa & Wellness',
    description:
      'An indulgent sanctuary of relaxation with signature treatments, steam rooms, and serene therapy suites.',
  },
  {
    icon: Waves,
    title: 'Pool & Waterfront',
    description:
      'Stunning lagoon-side pools with cabana service, sun loungers, and breathtaking waterfront views.',
  },
  {
    icon: Music2,
    title: 'Live Entertainment',
    description:
      'Captivating performances nightly – from jazz to live bands – ensuring every evening is an occasion.',
  },
  {
    icon: Wine,
    title: 'Bar & Lounge',
    description:
      'Sophisticated cocktail bars and intimate lounges where expert mixologists craft bespoke creations.',
  },
]

function useIntersect(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, visible }
}

export default function Amenities() {
  const { ref, visible } = useIntersect()

  return (
    <section id="amenities" className="relative py-28 bg-charcoal overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.4) 50%, transparent 100%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.4) 50%, transparent 100%)',
        }}
      />

      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #D4AF37 0, #D4AF37 1px, transparent 0, transparent 50%)',
          backgroundSize: '24px 24px',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-sans text-xs tracking-[0.4em] text-gold/70 uppercase mb-4">
            The Full Experience
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            Relaxation &amp; Resort{' '}
            <span className="gold-text">Amenities</span>
          </h2>
          <div className="section-divider mb-8" />
          <p className="font-sans text-base md:text-lg text-cream/70 max-w-2xl mx-auto leading-relaxed">
            Nash Resort isn't just about gaming and dining – it's also a place to relax.
            Enjoy peaceful outdoor areas, comfortable waterside seating, and an atmosphere
            meant for rest, connection, and good times.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon
            return (
              <div
                key={amenity.title}
                className={`group glass-card glass-card-hover rounded-xl p-7 transition-all duration-700 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="mb-5">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center group-hover:bg-gold/20 group-hover:border-gold/50 transition-all duration-400">
                    <Icon size={24} className="text-gold" />
                  </div>
                </div>

                <h3 className="font-serif text-xl font-semibold text-cream mb-3 group-hover:text-gold transition-colors duration-300">
                  {amenity.title}
                </h3>

                <p className="font-sans text-sm text-cream/60 leading-relaxed">
                  {amenity.description}
                </p>

                <div className="mt-5 h-0.5 w-0 bg-gradient-to-r from-gold/60 to-transparent group-hover:w-full transition-all duration-500" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
