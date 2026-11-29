import { useState, useEffect, useRef } from 'react'
import { useLang } from '../contexts/LanguageContext'

const sections = ['home', 'about', 'services', 'howToStart', 'contact', 'faq']

const LANG_OPTIONS = [
  { code: 'en',      short: 'EN',   label: 'English' },
  { code: 'zh',      short: '繁中', label: '繁體中文' },
  { code: 'zh-hans', short: '简中', label: '简体中文' },
]

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const { t, lang, chooseLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef(null)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 100) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close lang dropdown when clicking outside
  useEffect(() => {
    function onClick(e) {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const currentLang = LANG_OPTIONS.find((o) => o.code === lang) || LANG_OPTIONS[0]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white/95'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2 font-bold text-navy text-lg leading-tight"
        >
          <span className="text-maple-red text-2xl">🍁</span>
          <span className="hidden sm:block">Maple Trust <span className="text-maple-red">Tax</span></span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => scrollTo(s)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                active === s
                  ? 'text-maple-red bg-red-50'
                  : 'text-gray-600 hover:text-navy hover:bg-gray-50'
              }`}
            >
              {t.nav[s]}
            </button>
          ))}
        </div>

        {/* Language dropdown + mobile menu button */}
        <div className="flex items-center gap-2">
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1 text-xs font-semibold border border-gray-300 rounded-full px-3 py-1 text-gray-600 hover:border-maple-red hover:text-maple-red transition-colors"
            >
              {currentLang.short}
              <svg className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => { chooseLang(opt.code); setLangOpen(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                      opt.code === lang
                        ? 'text-maple-red bg-red-50 font-semibold'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-navy hover:bg-gray-100"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            <div className="w-5 space-y-1">
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4">
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => { scrollTo(s); setMenuOpen(false) }}
              className={`block w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                active === s ? 'text-maple-red bg-red-50' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {t.nav[s]}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
