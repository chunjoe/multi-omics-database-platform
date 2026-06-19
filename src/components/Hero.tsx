import { ArrowRight, BrainCircuit, ChevronRight, Dna, FlaskConical, HeartPulse, Network, Waves } from 'lucide-react'
import { motion } from 'framer-motion'

const nodes = [
  { label: 'Genomics', Icon: Dna, className: 'blue' },
  { label: 'Transcriptomics', Icon: Waves, className: 'teal' },
  { label: 'Proteomics', Icon: FlaskConical, className: 'orange' },
  { label: 'Metabolomics', Icon: Network, className: 'purple' },
  { label: 'Clinical Data', Icon: HeartPulse, className: 'blue' },
]

export default function Hero() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="top" className="hero">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <motion.div className="hero-copy" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }}>
          <h1>多體學資料庫系統</h1>
          <p className="hero-subtitle">Multi-Omics Database Platform</p>
          <p className="hero-description">整合基因體、轉錄體、蛋白體、代謝體與臨床資料，打造 AI 驅動的精準醫療知識平台。</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => go('dashboard')}>查看系統儀表板 <ArrowRight size={17} /></button>
            <button className="button button-secondary" onClick={() => go('ai-assistant')}>探索 AI 分析能力 <BrainCircuit size={17} /></button>
          </div>
        </motion.div>
        <motion.div className="data-flow" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.12 }}>
          <div className="flow-header">
            <span>Living evidence stream</span>
            <small>Real-time integration</small>
          </div>
          <div className="flow-nodes">
            {nodes.map(({ label, Icon, className }, index) => (
              <div className="flow-step" key={label}>
                <div className={`flow-node flow-${className}`}><Icon size={23} /></div>
                <span>{label}</span>
                {index < nodes.length - 1 && <ChevronRight className="flow-arrow" size={17} />}
              </div>
            ))}
          </div>
          <div className="flow-stream" aria-hidden="true">
            {Array.from({ length: 34 }).map((_, index) => <i key={index} style={{ '--i': index } as React.CSSProperties} />)}
          </div>
          <div className="ai-core">
            <div className="ai-core-orbit orbit-one" />
            <div className="ai-core-orbit orbit-two" />
            <span><BrainCircuit size={42} /></span>
            <div><strong>AI Platform</strong><small>Unified evidence model</small></div>
          </div>
          <div className="flow-mini-chart">
            <div><span>Evidence confidence</span><strong>94.8%</strong></div>
            <svg viewBox="0 0 220 42" aria-hidden="true"><path d="M2 34 L20 28 L35 31 L52 18 L70 24 L86 14 L103 20 L121 9 L139 17 L154 11 L172 14 L190 6 L218 10" /></svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
