import { useLang } from '../contexts/LanguageContext'

const icons = ['📋', '⏰', '🌱', '💰', '💡']

export default function Services() {
  const { t } = useLang()
  const s = t.services

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-maple-red font-semibold text-sm uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-2">{s.title}</h2>
          <div className="w-16 h-1 bg-maple-red mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {s.list.map((item, i) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-2xl mb-4 group-hover:bg-maple-red group-hover:scale-110 transition-all">
                {icons[i]}
              </div>
              <h3 className="font-bold text-navy text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
