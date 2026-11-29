import { useLang } from '../contexts/LanguageContext'

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-navy via-navy-light to-[#1e3a5f] overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-[20rem] text-white leading-none select-none">🍁</div>
        <div className="absolute bottom-10 right-10 text-[12rem] text-white leading-none select-none">🍁</div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-28">
        <div className="inline-flex items-center gap-2 bg-maple-red/20 border border-maple-red/40 text-maple-red px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          🍁 Maple Trust Tax & Advisory
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
          {h.tagline}
        </h1>

        <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          {h.description}
        </p>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[h.badge1, h.badge2, h.badge3].map((badge) => (
            <span
              key={badge}
              className="flex items-center gap-2 bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm"
            >
              <span className="text-green-400">✓</span> {badge}
            </span>
          ))}
        </div>

        <button
          onClick={() => scrollTo('howToStart')}
          className="bg-maple-red hover:bg-maple-dark text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105 shadow-lg shadow-maple-red/30"
        >
          {h.cta}
        </button>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 30C1200 70 960 10 720 40C480 70 240 10 0 30L0 80Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
