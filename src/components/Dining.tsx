import { useEffect, useRef, useState } from 'react'
import { Clock, Star, ChefHat } from 'lucide-react'

const venues = [
  {
    name: 'The Meridian',
    type: 'Fine Dining',
    description:
      'An intimate fine-dining destination featuring seasonal menus and an extraordinary wine list, curated by our executive sommelier.',
    image:
      'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    hours: 'Dinner: 6pm – 11pm',
    rating: '5',
  },
  {
    name: 'Lagoon Terrace',
    type: 'Waterside Brasserie',
    description:
      'Casual elegance overlooking the lagoon. Indulge in fresh seafood, international favorites, and light bites all day long.',
    image:
      'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    hours: 'All Day: 8am – 10pm',
    rating: '5',
  },
  {
    name: 'The Golden Bar',
    type: 'Cocktail Lounge',
    description:
      'A sophisticated lounge where our master mixologists craft bespoke cocktails against a backdrop of live jazz and warm amber lighting.',
    image:
      'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    hours: 'Evening: 5pm – 2am',
    rating: '5',
  },
]

function useIntersect(threshold = 0.1) {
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

export default function Dining() {
  const { ref, visible } = useIntersect()

  return (
    <section id="dining" className="relative py-28 bg-charcoal-dark overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.4) 50%, transparent 100%)',
        }}
      />

      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-dark/98 via-charcoal-dark/90 to-charcoal-dark/98" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-sans text-xs tracking-[0.4em] text-gold/70 uppercase mb-4">
            Culinary Excellence
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
            Delightful <span className="gold-text">Dining</span>
          </h2>
          <div className="section-divider mb-8" />
          <p className="font-sans text-base md:text-lg text-cream/70 max-w-2xl mx-auto leading-relaxed">
            From intimate fine dining to casual waterside brasserie, Nash Resort's
            culinary venues offer a journey of flavors crafted by world-class chefs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {venues.map((venue, index) => (
            <div
              key={venue.name}
              className={`group glass-card glass-card-hover rounded-xl overflow-hidden transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/30 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="bg-gold/20 backdrop-blur-sm border border-gold/40 text-gold text-xs font-sans font-600 tracking-wider uppercase px-3 py-1.5 rounded-full">
                    {venue.type}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-serif text-xl font-semibold text-cream group-hover:text-gold transition-colors duration-300">
                    {venue.name}
                  </h3>
                  <div className="flex items-center gap-0.5 ml-2 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} className="text-gold fill-gold" />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Clock size={11} className="text-gold/50" />
                  <span className="font-sans text-xs text-cream/45 tracking-wide">
                    {venue.hours}
                  </span>
                </div>

                <p className="font-sans text-sm text-cream/65 leading-relaxed mb-5">
                  {venue.description}
                </p>

                <button className="btn-outline-gold w-full py-2.5 rounded text-xs tracking-widest uppercase font-sans">
                  Reserve a Table
                </button>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`glass-card rounded-2xl p-8 md:p-12 text-center transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <ChefHat size={36} className="text-gold mx-auto mb-5" />
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-cream mb-4">
            Private Dining &amp; Events
          </h3>
          <p className="font-sans text-base text-cream/65 max-w-xl mx-auto leading-relaxed mb-8">
            Host unforgettable private dinners, celebrations, and corporate gatherings in
            our exclusive event spaces with bespoke menus crafted to your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-gold px-8 py-3.5 rounded text-sm font-sans tracking-widest uppercase">
              Enquire Now
            </button>
            <button className="btn-outline-gold px-8 py-3.5 rounded text-sm font-sans tracking-widest uppercase">
              View Menus
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
