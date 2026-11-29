import { useLang } from '../contexts/LanguageContext'

export default function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy text-gray-300 py-10 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-2xl">🍁</span>
          <span className="font-bold text-white text-lg">Maple Trust Tax & Advisory</span>
        </div>
        <p className="text-sm text-gray-400 mb-1">{t.footer.tagline}</p>
        <p className="text-xs text-gray-500">© {year} Maple Trust Tax & Advisory. {t.footer.rights}</p>
      </div>
    </footer>
  )
}
