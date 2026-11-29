import { LanguageProvider } from './contexts/LanguageContext'
import LanguageModal from './components/LanguageModal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import HowToStart from './components/HowToStart'
import Contact from './components/Contact'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <LanguageProvider>
      <LanguageModal />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <HowToStart />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
