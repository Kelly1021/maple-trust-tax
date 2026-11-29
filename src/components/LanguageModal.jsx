import { useLang } from '../contexts/LanguageContext'

const options = [
  { code: 'en',      label: 'English',  sub: 'English' },
  { code: 'zh',      label: '繁體中文', sub: 'Traditional Chinese' },
  { code: 'zh-hans', label: '简体中文', sub: 'Simplified Chinese' },
]

export default function LanguageModal() {
  const { showModal, chooseLang } = useLang()

  if (!showModal) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-sm w-full mx-4 text-center">
        <div className="text-5xl mb-4">🍁</div>
        <h2 className="text-2xl font-bold text-navy mb-1">Maple Trust Tax & Advisory</h2>
        <p className="text-gray-500 text-sm mb-8">Please select your preferred language / 请选择语言 / 請選擇語言</p>
        <div className="flex flex-col gap-3">
          {options.map((opt, i) => (
            <button
              key={opt.code}
              onClick={() => chooseLang(opt.code)}
              className={`w-full py-3 rounded-xl font-semibold text-lg transition-colors ${
                i === 0
                  ? 'bg-maple-red text-white hover:bg-maple-dark'
                  : 'border-2 border-navy text-navy hover:bg-navy hover:text-white'
              }`}
            >
              {opt.label}
              <span className="block text-xs font-normal opacity-70 mt-0.5">{opt.sub}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
