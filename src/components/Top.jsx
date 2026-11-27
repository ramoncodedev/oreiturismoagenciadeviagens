import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Menu, X, MapPin, ArrowUpRight } from 'lucide-react'
import { NAV, IMG, wa, CIDADE, DESTINOS } from '../data'
import { Btn, ease, WhatsIcon } from './ui'

export function Logo({ size = 46 }) {
  return (
    <a href="#inicio" className="logo" aria-label="O Rei Turismo - início">
      <span className="logo-mark" style={{ width: size, height: size }}>
        <img src="/logo.png" alt="Logo O Rei Turismo" width={size} height={size} />
      </span>
      <span>
        O Rei Turismo
        <small>Viagens e turismo</small>
      </span>
    </a>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (window.lenis) open ? window.lenis.stop() : window.lenis.start()
  }, [open])

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease, delay: 0.3 }}
      >
        <div className="nav-inner">
          <Logo />
          <nav className="nav-links">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
          </nav>
          <Btn href={wa('Olá! Vim pelo site e quero planejar uma viagem com a O Rei Turismo.')} target="_blank" variant="blue" className="nav-cta">
            Planejar viagem
          </Btn>
          <button className="burger" aria-label="Abrir menu" onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ clipPath: 'circle(150% at 92% 5%)' }}
            exit={{ clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.7, ease }}
          >
            <button className="mobile-close" aria-label="Fechar menu" onClick={() => setOpen(false)}>
              <X />
            </button>
            {NAV.map((n, i) => (
              <motion.a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.06, ease, duration: 0.6 }}
              >
                {n.label}
              </motion.a>
            ))}
            <div className="mobile-cta">
              <Btn href={wa('Olá! Quero planejar uma viagem.')} target="_blank" variant="blue" icon={WhatsIcon}>Falar no WhatsApp</Btn>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

const SLIDES = DESTINOS.slice(0, 6)

function HeroCard() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 3500)
    return () => clearInterval(t)
  }, [])
  const d = SLIDES[i]
  return (
    <motion.div
      className="hero-card"
      initial={{ opacity: 0, y: 80, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.3, ease, delay: 1.1 }}
    >
      <div className="hero-card-head">
        <h3><span className="dot" /> Planeje sua próxima viagem</h3>
        <p>Pacotes, hospedagens e roteiros sob medida, com atendimento do início ao fim.</p>
      </div>
      <div className="hero-media">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={d.nome}
            src={d.img}
            alt={d.nome}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease }}
          />
        </AnimatePresence>
        <div className="hero-media-top">
          <AnimatePresence mode="wait">
            <motion.span
              key={d.nome}
              className="hero-media-tag"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4 }}
            >
              <MapPin size={13} /> {d.nome}
            </motion.span>
          </AnimatePresence>
          <div className="hero-bars">
            {SLIDES.map((s, k) => (
              <span key={s.nome} className={k === i ? 'on' : k < i ? 'done' : ''}>
                {k === i && <motion.i key={i} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.5, ease: 'linear' }} />}
              </span>
            ))}
          </div>
        </div>
        <a className="hero-media-cta" href={wa(`Olá! Quero um orçamento de viagem para ${d.nome}.`)} target="_blank" rel="noreferrer">
          Quero ir para {d.nome} <span><ArrowUpRight size={16} /></span>
        </a>
      </div>
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '45%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const lines = [['Sua', 'próxima', 'viagem,'], ['tratada', 'como'], ['realeza.']]
  let k = 0
  return (
    <section className="hero" id="inicio" ref={ref}>
      <motion.div className="hero-bg" style={{ scale, y }}>
        <motion.img
          src={IMG.hero}
          alt="Praia com coqueiro e mar azul"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          fetchPriority="high"
        />
      </motion.div>
      <div className="hero-tint" />

      <motion.div className="hero-word" style={{ y: wordY }} aria-hidden>
        {'O REI'.split('').map((c, i) => (
          <motion.span
            key={i}
            initial={{ y: '40%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease, delay: 0.25 + i * 0.09 }}
          >
            {c === ' ' ? <span style={{ width: '.2em', display: 'inline-block' }} /> : c}
          </motion.span>
        ))}
      </motion.div>

      <motion.div className="wrap hero-content" style={{ opacity: fade }}>
        <div className="hero-left">
          <motion.span className="hero-eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }}>
            <MapPin size={14} /> Agência de viagens · {CIDADE}
          </motion.span>
          <h1>
            {lines.map((ln, li) => (
              <span className="hl" key={li}>
                {ln.map((w) => {
                  const d = 0.75 + k++ * 0.06
                  return (
                    <span className="mask" key={w}>
                      <motion.span
                        className={w === 'realeza.' ? 'serif' : undefined}
                        style={{ display: 'inline-block' }}
                        initial={{ y: '110%' }}
                        animate={{ y: 0 }}
                        transition={{ duration: 1, ease, delay: d }}
                      >
                        {w}&nbsp;
                      </motion.span>
                    </span>
                  )
                })}
              </span>
            ))}
          </h1>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: 0.9 }}>
            <Btn href="#destinos">Explorar destinos</Btn>
            <a className="hero-link" href={wa('Olá! Vim pelo site e quero planejar uma viagem.')} target="_blank" rel="noreferrer">
              ou fale no WhatsApp <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
        <HeroCard />
      </motion.div>
    </section>
  )
}

export function Marquee() {
  const items = ['Pacotes de viagem', 'Hospedagens', 'Lua de mel', 'Viagens em família', 'Serra Gaúcha', 'Nordeste', 'Portugal', 'Roteiros personalizados', 'Grupos']
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {[...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  )
}
