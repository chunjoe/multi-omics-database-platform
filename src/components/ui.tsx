import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Dna, LoaderCircle, CheckCircle2, Clock3 } from 'lucide-react'

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="brand" aria-label="多體學資料庫系統首頁">
      <span className="brand-mark"><Dna size={compact ? 22 : 26} strokeWidth={2.1} /></span>
      <span className="brand-copy">
        <strong>多體學資料庫系統</strong>
        {!compact && <small>Multi-Omics Database Platform</small>}
      </span>
    </a>
  )
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
}: {
  kicker: string
  title: string
  description: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={`section-heading ${align === 'center' ? 'section-heading-center' : ''}`}>
      <span className="section-index">{kicker}</span>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  )
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase()
  const Icon = normalized === 'completed' || normalized === 'success' ? CheckCircle2 : normalized === 'processing' ? LoaderCircle : Clock3
  return (
    <span className={`status-badge status-${normalized}`}>
      <Icon size={12} className={normalized === 'processing' ? 'spin-slow' : ''} />
      {status}
    </span>
  )
}

export function MiniSparkline({ color }: { color: string }) {
  return (
    <svg className="sparkline" viewBox="0 0 110 26" role="img" aria-label="成長趨勢圖">
      <path d="M2 21 L12 14 L22 18 L31 8 L41 13 L51 10 L61 18 L72 6 L82 11 L92 5 L108 9" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 21 L12 14 L22 18 L31 8 L41 13 L51 10 L61 18 L72 6 L82 11 L92 5 L108 9 L108 26 L2 26 Z" fill={color} opacity="0.08" />
    </svg>
  )
}
