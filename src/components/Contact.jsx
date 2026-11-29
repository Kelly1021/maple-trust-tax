import { useLang } from '../contexts/LanguageContext'

const contactItems = (t) => [
  {
    icon: '✉️',
    label: t.contact.email,
    value: 'mapletrusttax@gmail.com',
    href: 'mailto:mapletrusttax@gmail.com',
  },
  {
    icon: '💬',
    label: t.contact.whatsapp,
    value: '+1 (236) 990-8126',
    href: 'https://wa.me/12369908126',
  },
  {
    icon: '📱',
    label: t.contact.wechat,
    value: '911829670',
    href: null,
  },
  {
    icon: '📞',
    label: t.contact.phone,
    value: '1 (236) 990-8126',
    note: t.contact.phoneNote,
    href: 'tel:12369908126',
  },
]

export default function Contact() {
  const { t } = useLang()
  const items = contactItems(t)

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-maple-red font-semibold text-sm uppercase tracking-widest">Get in Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-2">{t.contact.title}</h2>
          <div className="w-16 h-1 bg-maple-red mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {items.map((item) => (
            <div key={item.label} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center text-2xl shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">{item.label}</div>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy hover:text-maple-red transition-colors">
                    {item.value}
                  </a>
                ) : (
                  <span className="font-semibold text-navy">{item.value}</span>
                )}
                {item.note && <span className="text-gray-400 text-xs ml-1">{item.note}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
