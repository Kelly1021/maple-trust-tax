import { useLang } from '../contexts/LanguageContext'

const icons = ['🏠', '🎓', '👴', '💼']

export default function About() {
  const { t } = useLang()
  const a = t.about

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-maple-red font-semibold text-sm uppercase tracking-widest">{a.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-2">{a.title}</h2>
          <div className="w-16 h-1 bg-maple-red mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">{a.body}</p>
            <p className="text-navy font-semibold mb-4">{a.subtitle}</p>
            <ul className="space-y-3">
              {a.clients.map((c, i) => (
                <li key={c} className="flex items-center gap-3 text-gray-700">
                  <span className="text-2xl">{icons[i]}</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="text-gray-600 italic mt-6 border-l-4 border-maple-red pl-4">{a.closing}</p>
          </div>

          <div className="bg-gradient-to-br from-navy to-navy-light rounded-2xl p-8 text-white">
            <div className="text-6xl font-extrabold text-maple-red mb-2">{a.statNumber}</div>
            <p className="text-gray-200 mb-8">{a.statLabel}</p>
            <div className="space-y-4">
              {a.highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-maple-red/20 flex items-center justify-center text-maple-red font-bold shrink-0">✓</div>
                  <span className="text-gray-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
