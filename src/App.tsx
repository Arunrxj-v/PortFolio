import { Header } from './components/Header'
import { useReveal } from './hooks/useReveal'
import { About } from './sections/About'
import { Approach } from './sections/Approach'
import { Contact } from './sections/Contact'
import { CurrentlyBuilding } from './sections/CurrentlyBuilding'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Stack } from './sections/Stack'
import { Work } from './sections/Work'

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <CurrentlyBuilding />
        <Work />
        <Approach />
        <About />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
