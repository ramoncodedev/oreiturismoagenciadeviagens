import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export const ease = [0.2, 0.8, 0.2, 1]

export function Reveal({ children, delay = 0, y = 40, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Título com palavras subindo por máscara */
export function SplitTitle({ text, className = 'h2', as = 'h2', delay = 0, accent }) {
  const M = motion[as]
  const words = text.split(' ')
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span className="mask" key={i}>
          <motion.span
            style={{ display: 'inline-block' }}
            className={accent && accent.includes(w) ? 'serif' : undefined}
            variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.9, ease } } }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </M>
  )
}

export function Btn({ children, href, variant = '', icon, onClick, target, type, className = '' }) {
  const Icon = icon || ArrowUpRight
  const inner = (
    <>
      {children}
      <span className="ico">
        <Icon size={18} />
      </span>
    </>
  )
  if (href)
    return (
      <a className={`btn ${variant} ${className}`} href={href} target={target} rel={target ? 'noreferrer' : undefined} onClick={onClick}>
        {inner}
      </a>
    )
  return (
    <button className={`btn ${variant} ${className}`} onClick={onClick} type={type}>
      {inner}
    </button>
  )
}

export function Crown({ size = 18, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 18 4.4 7.5l4.6 4.7L12 5l3 7.2 4.6-4.7L21 18H3Z" fill={color} />
      <rect x="3" y="19.5" width="18" height="2" rx="1" fill="#f5c451" />
    </svg>
  )
}

export function WhatsIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.48-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.4h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.37 9.37 0 0 1-1.44-5c0-5.18 4.22-9.4 9.41-9.4 2.51 0 4.87.98 6.65 2.76a9.34 9.34 0 0 1 2.75 6.65c0 5.18-4.22 9.4-9.4 9.4m8-17.4A11.25 11.25 0 0 0 12.05.7C5.82.7.75 5.77.75 12c0 1.99.52 3.94 1.51 5.65L.65 23.5l5.98-1.57a11.3 11.3 0 0 0 5.41 1.38h.01c6.22 0 11.3-5.07 11.3-11.3 0-3.02-1.18-5.86-3.31-7.99" />
    </svg>
  )
}

export function InstaIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}
