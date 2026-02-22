import { useEffect, useRef, useState } from 'react'
import { BedDouble, Eye, Layers } from 'lucide-react'

const rooms = [
  {
    title: 'Classic Rooms',
    description: 'Comfortable and chic spaces with quality bedding and sleek bathrooms',
    icon: BedDouble,
    image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    detail: 'From 180 sqft',
    tag: 'Most Popular',
  },
  {
    title: 'Lagoon View Rooms',
    description: 'Enhanced layouts boasting scenic water vistas',
    icon: Eye,
    image: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    detail: 'From 240 sqft',
    tag: 'Lagoon Vista',
  },
  {
    title: 'Executive Suites',
    description: 'Spacious areas with separate lounges and private outdoor terraces',
    icon: Layers,
    image: 'https://images.pexels.com/photos/1458457/pexels-photo-1458457.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    detail: 'From 480 sqft',
    tag: 'Premium',
  },
]

function useIntersect(threshold = 0.15) {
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

export default function Accommodations() {
  const { ref, visible } = useIntersect()

  return (
    <section id="accommodations" className="relative py-28 bg-navy-light overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1001965/pexels-photo-1001965.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/95 via-navy-light/90 to-navy/95" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-sans text-xs tracking-[0.4em] text-gold/70 uppercase mb-4">
            Rest &amp; Rejuvenation
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            Stylish <span className="gold-text">Accommodations</span>
          </h2>
          <div className="section-divider mb-8" />
          <p className="font-sans text-base md:text-lg text-cream/70 max-w-2xl mx-auto leading-relaxed mb-4">
            Unwind in beautifully appointed rooms and suites featuring contemporary
            design, soft fabrics, and soothing color palettes.
          </p>
          <p className="font-sans text-base text-cream/60 max-w-2xl mx-auto leading-relaxed">
            Floor-to-ceiling windows flood the rooms with light and offer tranquil views
            of the lagoon or resort grounds – perfect for rest and rejuvenation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room, index) => {
            const Icon = room.icon
            return (
              <div
                key={room.title}
                className={`group relative glass-card glass-card-hover rounded-xl overflow-hidden transition-all duration-700 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" />

                  <div className="absolute top-4 right-4">
                    <span className="bg-gold text-navy-deep text-xs font-sans font-700 tracking-wider uppercase px-3 py-1.5 rounded-full">
                      {room.tag}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4">
                    <div className="w-9 h-9 rounded-full bg-gold/20 backdrop-blur-sm border border-gold/40 flex items-center justify-center">
                      <Icon size={16} className="text-gold" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-serif text-xl font-semibold text-cream group-hover:text-gold transition-colors duration-300">
                      {room.title}
                    </h3>
                    <span className="font-sans text-xs text-gold/60 mt-1 whitespace-nowrap ml-3">
                      {room.detail}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-cream/65 leading-relaxed mb-5">
                    {room.description}
                  </p>
                  <button className="btn-outline-gold w-full py-2.5 rounded text-xs tracking-widest uppercase font-sans">
                    View Details
                  </button>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
