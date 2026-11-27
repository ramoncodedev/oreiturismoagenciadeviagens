import { useEffect } from 'react'
import Lenis from 'lenis'
import { Nav, Hero, Marquee } from './components/Top'
import {
  About, GlobeSection, Destinos, Pacotes, Servicos, ComoFunciona, Tipos, PorQue, Galeria, Instagram, Faq, Contato, Footer, WhatsFloat,
} from './components/Sections'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), autoRaf: true, anchors: { offset: -90 } })
    window.lenis = lenis
    return () => { lenis.destroy(); window.lenis = undefined }
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <GlobeSection />
        <Destinos />
        <Pacotes />
        <Servicos />
        <ComoFunciona />
        <Tipos />
        <PorQue />
        <Galeria />
        <Instagram />
        <Faq />
        <Contato />
      </main>
      <Footer />
      <WhatsFloat />
    </>
  )
}
