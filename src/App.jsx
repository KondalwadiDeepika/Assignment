import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProgressSections from './components/ProgressSections'
import Offers from './components/Offers'
import Testimonials from './components/Testimonials'
import Newsletter from './components/Newsletter'

export default function App() {
  const [selectedOffer, setSelectedOffer] = useState(null)

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <div id="home">
        <Header />
        <Hero />
      </div>
      <ProgressSections onLearnMore={scrollToServices} />
      <div id="services">
        <Offers selectedOffer={selectedOffer} onSelectOffer={setSelectedOffer} />
      </div>
      <div id="contact">
        <Testimonials />
      </div>
      <div id="faqs">
        <Newsletter />
      </div>
    </main>
  )
}
