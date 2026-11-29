import { createContext, useContext, useState, useEffect } from 'react'
import en from '../translations/en'
import zh from '../translations/zh'
import zhHans from '../translations/zh-hans'

const translations = { en, zh, 'zh-hans': zhHans }
export const LANGS = ['en', 'zh', 'zh-hans']

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(null) // null = not chosen yet
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('mt-lang')
    if (LANGS.includes(saved)) {
      setLang(saved)
    } else {
      setShowModal(true)
    }
  }, [])

  function chooseLang(code) {
    localStorage.setItem('mt-lang', code)
    setLang(code)
    setShowModal(false)
  }

  const t = translations[lang] || en

  return (
    <LanguageContext.Provider value={{ lang, t, chooseLang, showModal }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
