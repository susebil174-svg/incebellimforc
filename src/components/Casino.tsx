import { useEffect, useRef, useState } from 'react'
import { Dice5, Trophy, Zap, Shield } from 'lucide-react'

const highlights = [
  {
    icon: Dice5,
    label: 'Classic Table Games',
    description: 'Blackjack, Roulette, Baccarat, and Poker tables staffed by professional dealers.',
  },
  {
    icon: Zap,
    label: 'Premium Slots',
    description: 'Hundreds of the latest slot machines and electronic gaming titles on our floor.',
  },
  {
    icon: Trophy,
    label: 'Private High Roller',
    description: 'Exclusive suites for discerning guests seeking elevated privacy and high-limit play.',
  },
  {
    icon: Shield,
    label: 'Responsible Gaming',
    description: 'Committed to safe entertainment with full support programs for our valued guests.',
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

export default function Casino() {
  const { ref, visible } = useIntersect()

  return (
    <section id="casino" className="relative py-28 bg-navy overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/3274903/pexels-photo-3274903.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-navy/95 via-navy/85 to-charcoal/95" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-700 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <p className="font-sans text-xs tracking-[0.4em] text-gold/70 uppercase mb-4">
              Gaming &amp; Entertainment
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-6 leading-tight">
              Dynamic Gaming at{' '}
              <span className="gold-text">Nash Resort</span>
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-gold to-transparent mb-8" />
            <p className="font-sans text-base text-cream/70 leading-relaxed mb-6">
              Our casino floor is the heartbeat of Nash Resort – a dazzling space where
              the thrill of possibility meets world-class hospitality. From the spin of
              the roulette wheel to the shuffle of cards at our blackjack tables, every
              moment is designed to delight.
            </p>
            <p className="font-sans text-base text-cream/60 leading-relaxed mb-10">
              Open to adults nightly, our gaming venues are complemented by attentive
              cocktail service, ambient music, and the unmistakable energy of a truly
              great casino resort.
            </p>

            <button className="btn-gold px-8 py-4 rounded text-sm font-sans tracking-widest uppercase">
              Explore the Casino
            </button>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative mb-8 rounded-xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3279691/pexels-photo-3279691.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop"
                alt="Casino gaming floor"
                className="w-full h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-gold/20">
                <p className="font-serif text-sm text-gold italic">
                  "The finest gaming experience in the region"
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className={`glass-card glass-card-hover rounded-xl p-4 transition-all duration-700 ${
                      visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{ transitionDelay: `${300 + i * 100}ms` }}
                  >
                    <Icon size={18} className="text-gold mb-2.5" />
                    <h4 className="font-sans text-xs font-600 text-cream mb-1.5 tracking-wide">
                      {item.label}
                    </h4>
                    <p className="font-sans text-xs text-cream/50 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
