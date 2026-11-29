import { useState } from 'react'
import { useLang } from '../contexts/LanguageContext'

export default function FAQ() {
  const { t } = useLang()
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-maple-red font-semibold text-sm uppercase tracking-widest">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-2">{t.faq.title}</h2>
          <div className="w-16 h-1 bg-maple-red mx-auto mt-4 rounded-full" />
        </div>

        <div className="space-y-3">
          {t.faq.items.map((item, i) => (
            <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span className="font-semibold text-navy pr-4">{item.q}</span>
                <span className={`shrink-0 text-maple-red text-xl transition-transform ${openIdx === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              {openIdx === i && (
                <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
