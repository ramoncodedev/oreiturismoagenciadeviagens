import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion'
import {
  ArrowUpRight, ArrowRight, Plus, MapPin, Globe2, Compass, HeartHandshake, Plane, Wallet,
  ShieldCheck, Sparkles, MessageCircle, ClipboardList, CheckCircle2, Luggage, Hand, Send, Clock,
} from 'lucide-react'
import {
  IMG, DESTINOS, PACOTES, SERVICOS, ETAPAS, TIPOS, DIFERENCIAIS, GALERIA, FAQ, NAV, wa, INSTAGRAM, CIDADE,
} from '../data'
import { Reveal, SplitTitle, Btn, ease, WhatsIcon, InstaIcon } from './ui'
import { Logo } from './Top'

const Globe = lazy(() => import('./Globe'))

/* ---------------- SOBRE ---------------- */
function ScrollWords({ text }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref}>
      {words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  )
}
function Word({ children, p, range }) {
  const color = useTransform(p, range, ['#b9c1cd', '#0b1626'])
  return <motion.span className="w" style={{ color }}>{children} </motion.span>
}

export function About() {
  const stats = [
    { icon: Globe2, big: 'Brasil & Portugal', label: 'Os melhores destinos do país e de Portugal' },
    { icon: Sparkles, big: 'Sob medida', label: 'Roteiros pensados para o seu perfil', hl: true },
    { icon: HeartHandshake, big: 'Lado a lado', label: 'Atendimento do planejamento ao retorno' },
  ]
  return (
    <section className="section" id="sobre">
      <div className="wrap">
        <div className="about-grid">
          <Reveal className="about-img"><img src={IMG.planning} alt="Planejamento de viagem com mapa" loading="lazy" /></Reveal>
          <div className="about-text">
            <ScrollWords text="A O Rei Turismo cuida de cada detalhe da sua viagem: do planejamento à escolha das melhores opções de pacotes e hospedagens, com atendimento próximo e soluções que cabem no seu planejamento." />
            <Btn href="#como-funciona">Entenda como funciona</Btn>
          </div>
          <Reveal className="about-img tall" delay={0.15}><img src={IMG.traveler} alt="Viajante admirando a paisagem" loading="lazy" /></Reveal>
        </div>
        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.big} delay={i * 0.12} className={`stat ${s.hl ? 'hl' : ''}`}>
              <span className="si"><s.icon size={18} /></span>
              <div style={{ marginTop: 'auto' }}>
                <strong style={{ fontSize: 'clamp(34px,3.6vw,48px)' }}>{s.big}</strong>
                <span>{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- GLOBO 3D ---------------- */
export function GlobeSection() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '200px' })
  const [userPicked, setUserPicked] = useState(false)

  useEffect(() => {
    if (!inView || userPicked) return
    const t = setInterval(() => setActive((a) => (a + 1) % DESTINOS.length), 3200)
    return () => clearInterval(t)
  }, [inView, userPicked])

  return (
    <section className="section globe-sec" ref={ref}>
      <div className="wrap globe-grid">
        <div>
          <span className="pill dark">De norte a sul (e Portugal)</span>
          <SplitTitle text="Saindo de São Paulo para os destinos mais lindos." accent={['lindos.']} />
          <Reveal delay={0.2}>
            <p className="lead" style={{ marginTop: 18 }}>
              Serra, praia, natureza ou a terrinha em Portugal: montamos sua viagem com voo, hospedagem e passeios, saindo daqui.
            </p>
            <span className="globe-origin"><MapPin size={16} /> Origem: {CIDADE}</span>
          </Reveal>
          <div className="globe-list">
            {DESTINOS.map((d, i) => (
              <button
                key={d.nome}
                className={i === active ? 'on' : ''}
                onMouseEnter={() => { setUserPicked(true); setActive(i) }}
                onClick={() => { setUserPicked(true); setActive(i) }}
              >
                <span>{d.nome}<br /><small>{d.local}</small></span>
                <Plane size={16} />
              </button>
            ))}
          </div>
        </div>
        <Reveal className="globe-wrap" y={60}>
          <div className="globe-glow" />
          {inView && (
            <Suspense fallback={null}>
              <Globe destinos={DESTINOS} active={active} />
            </Suspense>
          )}
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- DESTINOS ---------------- */
function DestCard({ d, i, onActive }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-48% 0px -48% 0px' })
  useEffect(() => { if (inView) onActive(i) }, [inView, i, onActive])
  return (
    <Reveal>
      <a
        ref={ref}
        id={`dest-${i}`}
        className="dcard"
        href={wa(`Olá! Tenho interesse em uma viagem para ${d.nome}. Pode me passar opções?`)}
        target="_blank"
        rel="noreferrer"
        style={{ display: 'block' }}
      >
        <div className="dcard-img">
          <img src={d.img} alt={d.nome} loading="lazy" />
          <span className="dcard-tag">{d.tipo}</span>
        </div>
        <div className="dcard-body">
          <div>
            <h3>{d.nome}</h3>
            <p><MapPin size={13} /> {d.local}</p>
            <span className="desc">{d.desc}</span>
          </div>
          <span className="round"><ArrowUpRight size={18} /></span>
        </div>
      </a>
    </Reveal>
  )
}

export function Destinos() {
  const [active, setActive] = useState(0)
  const go = (i) => window.lenis?.scrollTo(`#dest-${i}`, { offset: -window.innerHeight / 2 + 220 })
  return (
    <section className="section" id="destinos">
      <div className="wrap dest-grid">
        <div className="dest-head">
          <span className="pill">Destinos</span>
          <SplitTitle text="Destinos para viagens inesquecíveis." accent={['inesquecíveis.']} />
          <p className="lead">Alguns dos lugares que mais amamos planejar. Clique em um destino e peça seu orçamento direto no WhatsApp.</p>
          <div style={{ marginTop: 28 }}>
            <Btn href={wa('Olá! Ainda não sei o destino. Podem me sugerir opções?')} target="_blank" variant="dark">Não sei o destino ainda</Btn>
          </div>
        </div>
        <div className="dest-cards">
          {DESTINOS.map((d, i) => <DestCard key={d.nome} d={d} i={i} onActive={setActive} />)}
        </div>
        <ul className="dest-index">
          {DESTINOS.map((d, i) => (
            <li key={d.nome} className={i === active ? 'on' : ''} onClick={() => go(i)}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span>{d.nome}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- PACOTES ---------------- */
export function Pacotes() {
  return (
    <section className="section pack-sec" id="pacotes">
      <div className="wrap">
        <div className="center">
          <span className="pill dark">Nossos pacotes</span>
          <SplitTitle text="Pacotes prontos, com espaço para o seu jeito." accent={['jeito.']} />
          <Reveal delay={0.2}><p className="lead">Escolha uma ideia de viagem e a gente ajusta datas, hotel, passeios e orçamento para você.</p></Reveal>
        </div>
        <div className="pack-grid">
          {PACOTES.map((p, i) => (
            <Reveal key={p.titulo} delay={(i % 2) * 0.12}>
              <a className="pcard" href={wa(`Olá! Quero saber mais sobre o pacote "${p.titulo}".`)} target="_blank" rel="noreferrer">
                <div className="pcard-img"><img src={p.img} alt={p.titulo} loading="lazy" /></div>
                <div className="pcard-body">
                  <h3>{p.titulo}</h3>
                  <p>{p.desc}</p>
                  <div className="chips">{p.inclui.map((c) => <span key={c}>✓ {c}</span>)}</div>
                  <div className="pcard-foot">
                    <span style={{ fontSize: 14, fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 4 }}>Valores sob consulta</span>
                    <span className="round"><ArrowUpRight size={18} /></span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="center" style={{ marginTop: 50 }}>
          <Btn href={wa('Olá! Quero montar um pacote personalizado.')} target="_blank">Montar meu pacote</Btn>
        </div>
      </div>
    </section>
  )
}

/* ---------------- SERVIÇOS ---------------- */
export function Servicos() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="servicos">
      <div className="wrap">
        <div className="serv-head">
          <div>
            <span className="pill">O que fazemos</span>
            <SplitTitle text="Tudo que sua viagem precisa, em um só lugar." accent={['lugar.']} />
          </div>
          <Reveal><p className="lead">Do pacote completo à hospedagem avulsa: escolha o serviço e a gente resolve o resto.</p></Reveal>
        </div>
        <div className="serv-list">
          {SERVICOS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06} className={`serv-item ${open === i ? 'open' : ''}`}>
              <button className="serv-row" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="n">{s.n}</span>
                <h3>{s.titulo}</h3>
                <span className="round"><ArrowRight size={18} style={{ transform: open === i ? 'rotate(90deg)' : 'none', transition: 'transform .4s' }} /></span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="serv-panel">
                      <span />
                      <div>
                        <p>{s.desc}</p>
                        <Btn href={wa(`Olá! Quero saber mais sobre: ${s.titulo}.`)} target="_blank" variant="blue">Quero esse serviço</Btn>
                      </div>
                      <motion.div className="simg" initial={{ scale: 1.15, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease }}>
                        <img src={s.img} alt={s.titulo} loading="lazy" />
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- COMO FUNCIONA (scroll horizontal) ---------------- */
export function ComoFunciona() {
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  useLayoutEffect(() => {
    const m = () => {
      if (!track.current) return
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 48))
    }
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist])
  const icons = [MessageCircle, ClipboardList, CheckCircle2, Luggage]
  return (
    <section className="how" id="como-funciona" ref={ref}>
      <div className="how-sticky">
        <div className="wrap how-top">
          <div>
            <span className="pill">Como funciona</span>
            <SplitTitle text="Da ideia ao embarque em 4 passos." accent={['embarque']} />
          </div>
          <Reveal><p className="lead">Simples, rápido e sem complicação. Você fala com a gente e nós cuidamos do resto.</p></Reveal>
        </div>
        <motion.div className="how-track" ref={track} style={{ x }}>
          {ETAPAS.map((e, i) => {
            const Icon = icons[i]
            return (
              <div key={e.n} className={`how-card ${i === ETAPAS.length - 1 ? 'final' : ''}`}>
                <span className="tag"><Icon size={22} /></span>
                <span className="big">{e.n}</span>
                <h3>{e.titulo}</h3>
                <p>{e.desc}</p>
              </div>
            )
          })}
          <div className="how-card" style={{ background: 'var(--navy)', color: '#fff' }}>
            <span className="tag" style={{ background: '#25d366' }}><WhatsIcon size={22} /></span>
            <h3>Vamos começar?</h3>
            <p style={{ color: '#b7c2d6' }}>O primeiro passo leva menos de 1 minuto.</p>
            <div style={{ marginTop: 20 }}>
              <Btn href={wa('Olá! Quero dar o primeiro passo e planejar minha viagem.')} target="_blank">Chamar no WhatsApp</Btn>
            </div>
          </div>
        </motion.div>
        <div className="wrap how-progress"><motion.div style={{ scaleX: scrollYProgress }} /></div>
      </div>
    </section>
  )
}

/* ---------------- TIPOS DE VIAGEM ---------------- */
export function Tipos() {
  return (
    <section className="section" id="tipos">
      <div className="wrap">
        <div className="tipo-head">
          <div>
            <span className="pill">Estilos de viagem</span>
            <SplitTitle text="Escolha o tipo de viagem que você quer lembrar." accent={['lembrar.']} />
          </div>
          <Reveal><p className="lead">Cada viajante tem um motivo para partir. Escolha o que mais combina com você e a gente monta a viagem em volta disso.</p></Reveal>
        </div>
        <div className="tipo-grid">
          {TIPOS.map((t, i) => (
            <Reveal key={t.titulo} delay={(i % 3) * 0.1}>
              <motion.a
                className="tcard"
                href={wa(`Olá! Quero planejar uma viagem do tipo: ${t.titulo}.`)}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease }}
              >
                <div className="tl">
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{t.titulo}</h3>
                  <p>{t.desc}</p>
                </div>
                <div className="ti"><img src={t.img} alt={t.titulo} loading="lazy" /></div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- POR QUE A O REI ---------------- */
export function PorQue() {
  const icons = [HeartHandshake, Compass, Wallet, ShieldCheck]
  return (
    <section className="section why" id="por-que">
      <div className="wrap why-grid">
        <div className="why-head">
          <span className="pill">Por que a O Rei</span>
          <SplitTitle text="Viaje com quem entende de turismo." accent={['turismo.']} />
          <Reveal delay={0.2}>
            <p className="lead" style={{ marginTop: 18, color: 'var(--ink-2)' }}>
              Você aproveita a viagem. A gente cuida da parte chata: pesquisa, reservas, conferências e suporte.
            </p>
            <Btn href={wa('Olá! Quero planejar minha viagem com a O Rei Turismo.')} target="_blank" variant="blue">Quero viajar tranquilo</Btn>
          </Reveal>
        </div>
        <div className="why-cards">
          {DIFERENCIAIS.map((d, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={d.titulo} className="wcard" style={{ top: 130 + i * 22 }}>
                <span className="wi"><Icon size={22} /></span>
                <h3>{d.titulo}</h3>
                <p>{d.desc}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- GALERIA ---------------- */
export function Galeria() {
  const outer = useRef(null)
  const inner = useRef(null)
  const [left, setLeft] = useState(0)
  useLayoutEffect(() => {
    const m = () => setLeft(-(inner.current.scrollWidth - outer.current.offsetWidth))
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])
  return (
    <section className="section gal" id="galeria">
      <div className="wrap center">
        <span className="pill">Inspiração</span>
        <SplitTitle text="Momentos que fazem a viagem valer a pena." accent={['valer', 'pena.']} />
      </div>
      <div ref={outer} style={{ overflow: 'hidden' }}>
        <motion.div ref={inner} className="gal-track" drag="x" dragConstraints={{ left, right: 0 }} dragElastic={0.08}>
          {GALERIA.map((g, i) => (
            <motion.div
              key={g.label}
              className="gcard"
              initial={{ opacity: 0, y: 80, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, y: i % 2 ? 30 : 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease, delay: i * 0.08 }}
              whileHover={{ scale: 1.03 }}
            >
              <img src={g.img} alt={g.label} loading="lazy" draggable={false} />
              <span>• {g.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="gal-hint"><Hand size={16} /> Arraste para o lado</div>
    </section>
  )
}

/* ---------------- INSTAGRAM ---------------- */
export function Instagram() {
  return (
    <section className="section" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <Reveal className="insta">
          <div>
            <span className="pill">@oreiturismo</span>
            <h2>Acompanhe nossas viagens, ofertas e dicas no Instagram.</h2>
            <p>Novos destinos, promoções e bastidores das viagens dos nossos clientes. Siga e fique por dentro.</p>
            <Btn href={INSTAGRAM} target="_blank" variant="dark" icon={InstaIcon}>Seguir @oreiturismo</Btn>
          </div>
          <div className="insta-imgs">
            {[GALERIA[2], GALERIA[3], GALERIA[5]].map((g) => (
              <div key={g.label}><img src={g.img} alt={g.label} loading="lazy" /></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq" style={{ paddingTop: 40 }}>
      <div className="wrap center">
        <span className="pill">Dúvidas</span>
        <SplitTitle text="Perguntas frequentes" />
      </div>
      <div className="wrap">
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05} className={`faq-item ${open === i ? 'open' : ''}`}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {f.q} <Plus size={20} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} style={{ overflow: 'hidden' }}>
                    <p className="faq-a">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- CONTATO / FORM ---------------- */
export function Contato() {
  const tipos = ['Pacote completo', 'Só hospedagem', 'Lua de mel', 'Família', 'Grupo', 'Ainda não sei']
  const orc = ['Até R$ 3 mil', 'R$ 3 a 6 mil', 'R$ 6 a 12 mil', 'Acima de R$ 12 mil', 'Prefiro conversar']
  const [f, setF] = useState({ nome: '', destino: '', ida: '', pessoas: '', tipo: 'Pacote completo', orc: 'Prefiro conversar', msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = (e) => {
    e.preventDefault()
    const msg =
      `Olá, O Rei Turismo! Meu nome é ${f.nome}.\n\n` +
      `✈️ Destino: ${f.destino || 'Quero sugestões'}\n` +
      `📅 Data prevista: ${f.ida || 'A definir'}\n` +
      `👥 Pessoas: ${f.pessoas || 'A definir'}\n` +
      `🧳 Tipo: ${f.tipo}\n` +
      `💰 Orçamento: ${f.orc}` +
      (f.msg ? `\n\n📝 ${f.msg}` : '')
    window.open(wa(msg), '_blank')
  }
  return (
    <section className="section" id="contato" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <Reveal className="contact-box">
          <div className="contact-img">
            <img src={IMG.cta} alt="Praia de Fernando de Noronha" loading="lazy" />
            <div className="ci">
              <span className="pill dark" style={{ color: '#fff' }}>Orçamento sem compromisso</span>
              <h2 style={{ marginTop: 16 }}>Pronto para planejar uma viagem <span className="serif" style={{ color: 'var(--gold)' }}>do seu jeito?</span></h2>
              <div className="info">
                <span><MapPin size={16} /> {CIDADE}</span>
                <span><Clock size={16} /> Resposta rápida pelo WhatsApp</span>
                <span><InstaIcon size={16} /> @oreiturismo</span>
              </div>
            </div>
          </div>
          <form className="form" onSubmit={send}>
            <h3>Conte sobre a sua viagem</h3>
            <p>Preencha e enviamos tudo direto para o nosso WhatsApp.</p>
            <div className="field">
              <label htmlFor="c-nome">Seu nome *</label>
              <input id="c-nome" required value={f.nome} onChange={set('nome')} placeholder="Como podemos te chamar?" />
            </div>
            <div className="field">
              <label htmlFor="c-dest">Destino</label>
              <input id="c-dest" value={f.destino} onChange={set('destino')} placeholder="Ex.: Gramado, Noronha, Lisboa..." />
            </div>
            <div className="field">
              <label htmlFor="c-ida">Quando pretende ir?</label>
              <input id="c-ida" value={f.ida} onChange={set('ida')} placeholder="Ex.: julho/2027" />
            </div>
            <div className="field">
              <label htmlFor="c-pes">Quantas pessoas?</label>
              <input id="c-pes" value={f.pessoas} onChange={set('pessoas')} placeholder="Ex.: 2 adultos e 1 criança" />
            </div>
            <div className="field full">
              <label>Tipo de viagem</label>
              <div className="chip-group">
                {tipos.map((t) => (
                  <button type="button" key={t} className={f.tipo === t ? 'on' : ''} onClick={() => setF({ ...f, tipo: t })}>{t}</button>
                ))}
              </div>
            </div>
            <div className="field full">
              <label>Orçamento estimado</label>
              <div className="chip-group">
                {orc.map((t) => (
                  <button type="button" key={t} className={f.orc === t ? 'on' : ''} onClick={() => setF({ ...f, orc: t })}>{t}</button>
                ))}
              </div>
            </div>
            <div className="field full">
              <label htmlFor="c-msg">Algo mais? (opcional)</label>
              <textarea id="c-msg" value={f.msg} onChange={set('msg')} placeholder="Comemoração especial, preferência de hotel, passeios que não podem faltar..." />
            </div>
            <Btn type="submit" variant="blue" icon={Send}>Enviar pelo WhatsApp</Btn>
            <span className="note">Seus dados vão apenas para a conversa com a O Rei Turismo.</span>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- FOOTER ---------------- */
export function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '0%'])
  const wordY = useTransform(scrollYProgress, [0.4, 1], [120, 0])
  return (
    <footer className="footer" ref={ref}>
      <div className="footer-banner">
        <motion.img src={IMG.footer} alt="" style={{ y }} loading="lazy" />
      </div>
      <div className="wrap">
        <div className="footer-top">
          <div>
            <small>Fale com a gente</small>
            <a className="big-link" href={wa('Olá! Vim pelo site da O Rei Turismo.')} target="_blank" rel="noreferrer">
              <WhatsIcon size={26} /> Chamar no WhatsApp
            </a>
            <div style={{ marginTop: 14 }}>
              <a className="big-link" style={{ fontSize: 18 }} href={INSTAGRAM} target="_blank" rel="noreferrer"><InstaIcon /> @oreiturismo</a>
            </div>
          </div>
          <div className="footer-links">
            <small>Navegação</small>
            {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </div>
          <div>
            <small>Onde estamos</small>
            <p style={{ fontSize: 17 }}>{CIDADE}</p>
            <p style={{ color: '#8a97ad', marginTop: 6, fontSize: 14 }}>Atendemos clientes de todo o Brasil.</p>
            <div style={{ marginTop: 22 }}><Logo /></div>
          </div>
        </div>
        <motion.div className="footer-word" style={{ y: wordY }}>O Rei <span className="serif">Turismo</span></motion.div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} O Rei Turismo. Todos os direitos reservados.</span>
          <span>Desenvolvido por RM SITES</span>
        </div>
      </div>
    </footer>
  )
}

export function WhatsFloat() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          className="wa-float"
          href={wa('Olá! Vim pelo site e quero planejar uma viagem.')}
          target="_blank"
          rel="noreferrer"
          aria-label="Falar no WhatsApp"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          whileHover={{ scale: 1.08 }}
        >
          <WhatsIcon />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
