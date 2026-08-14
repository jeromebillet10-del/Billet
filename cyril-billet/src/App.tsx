import { MotionConfig } from 'framer-motion'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Approche } from './components/Approche'
import { Methode } from './components/Methode'
import { PourQui } from './components/PourQui'
import { APropos } from './components/APropos'
import { Temoignages } from './components/Temoignages'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#contenu"
        className="fixed left-4 top-4 z-[60] -translate-y-20 rounded-[var(--radius-sm)] bg-[var(--color-forest)] px-5 py-3 text-[0.85rem] font-medium text-[var(--color-ivory)] transition-transform duration-200 focus:translate-y-0"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <Approche />
        <Methode />
        <PourQui />
        <APropos />
        <Temoignages />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
