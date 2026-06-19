import { useState } from 'react'
import { BarChart3, BrainCircuit, Dna, FlaskConical, HeartPulse, Network, Radar, ScanSearch, Target, Waves } from 'lucide-react'
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { pathwayEnrichment } from '../data/mockData'
import { Reveal, SectionHeading } from './ui'

const layers = [
  { name: 'Genomics', detail: 'WES / WGS · 2,431 samples', Icon: Dna, color: 'blue' },
  { name: 'Transcriptomics', detail: 'RNA-seq · 2,421 samples', Icon: Waves, color: 'teal' },
  { name: 'Proteomics', detail: 'TMT / MS · 1,987 samples', Icon: FlaskConical, color: 'orange' },
  { name: 'Metabolomics', detail: 'LC-MS / NMR · 1,876 samples', Icon: Network, color: 'purple' },
  { name: 'Clinical Phenotype', detail: 'EHR / Phenodata · 2,615 patients', Icon: HeartPulse, color: 'teal' },
]

const survivalData = [
  { month: 0, high: 1, low: 1 }, { month: 8, high: .88, low: .78 }, { month: 16, high: .8, low: .61 },
  { month: 24, high: .71, low: .48 }, { month: 36, high: .62, low: .33 }, { month: 48, high: .55, low: .21 }, { month: 60, high: .48, low: .15 },
]

const heatmap = [2, 3, 4, 7, 8, 9, 7, 5, 3, 2, 2, 4, 5, 7, 9, 8, 6, 4, 3, 1, 3, 5, 6, 8, 9, 7, 5, 4, 2, 1, 2, 3, 6, 7, 8, 9, 8, 5, 3, 2, 1, 3, 4, 7, 8, 9, 6, 4]

function MiniVisual({ type }: { type: string }) {
  if (type === 'heatmap') return <div className="mini-heatmap">{heatmap.map((value, index) => <i key={index} style={{ opacity: value / 10 }} />)}</div>
  if (type === 'bars') return <div className="mini-chart-box"><ResponsiveContainer width="100%" height={74}><BarChart data={pathwayEnrichment.slice(0, 5)} layout="vertical" margin={{ left: 0, right: 0 }}><XAxis type="number" hide /><YAxis type="category" dataKey="pathway" hide /><Bar dataKey="value" fill="#2f7df1" radius={[0, 4, 4, 0]} /></BarChart></ResponsiveContainer></div>
  if (type === 'survival') return <div className="mini-chart-box"><ResponsiveContainer width="100%" height={74}><LineChart data={survivalData}><XAxis dataKey="month" hide /><YAxis domain={[0, 1]} hide /><Line dataKey="high" stroke="#f06b4f" strokeWidth={2} dot={false} /><Line dataKey="low" stroke="#2169dd" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></div>
  if (type === 'network') return <svg className="mini-network" viewBox="0 0 130 74" aria-hidden="true"><g stroke="#b9c9e5">{[[16,20,48,14],[16,20,42,48],[48,14,78,28],[42,48,78,28],[78,28,110,14],[78,28,108,54],[42,48,108,54]].map((line, i) => <line key={i} x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]} />)}</g>{[[16,20,'#1261f3'],[48,14,'#f28c28'],[42,48,'#08a8a8'],[78,28,'#1261f3'],[110,14,'#7651e8'],[108,54,'#f28c28']].map((n, i) => <circle key={i} cx={n[0]} cy={n[1]} r="5" fill={String(n[2])} />)}</svg>
  if (type === 'scatter') return <div className="mini-scatter">{Array.from({ length: 28 }).map((_, index) => <i key={index} style={{ left: `${8 + ((index * 17) % 86)}%`, top: `${12 + ((index * 29) % 70)}%`, background: index % 4 === 0 ? '#f28c28' : '#7651e8' }} />)}<span /></div>
  return <div className="mini-correlation">{Array.from({ length: 20 }).map((_, i) => <i key={i} style={{ left: `${i * 4.7 + 4}%`, top: `${54 - Math.sin(i) * 20 - i * 1.2}%` }} />)}</div>
}

const analyses = [
  { title: 'Differential Expression Analysis', text: 'Identify genes with significant expression changes.', Icon: BarChart3, type: 'heatmap' },
  { title: 'Pathway Enrichment', text: 'Discover enriched pathways and biological functions.', Icon: Radar, type: 'bars' },
  { title: 'Protein Interaction Network', text: 'Explore protein-protein interaction networks.', Icon: Network, type: 'network' },
  { title: 'Metabolite Correlation', text: 'Analyze metabolite correlations and modules.', Icon: ScanSearch, type: 'correlation' },
  { title: 'Survival Analysis', text: 'Evaluate survival outcomes and prognostic factors.', Icon: HeartPulse, type: 'survival' },
  { title: 'Biomarker Discovery', text: 'Identify diagnostic and prognostic biomarkers.', Icon: Target, type: 'scatter' },
]

export default function MultiOmicsAnalysis() {
  const [selectedLayer, setSelectedLayer] = useState('Genomics')
  return (
    <section id="analysis" className="section section-tint analysis-section">
      <div className="container">
        <Reveal><SectionHeading kicker="06" title="Multi-Omics Analysis" description="讓五層生物訊號在同一個 AI integration core 中被比較、關聯與解釋。" /></Reveal>
        <Reveal className="analysis-workspace product-shell">
          <div className="analysis-column input-layers">
            <span className="column-label">Input Omics Layers</span>
            {layers.map(({ name, detail, Icon, color }) => <button className={`omics-layer layer-${color} ${selectedLayer === name ? 'active' : ''}`} key={name} onClick={() => setSelectedLayer(name)}><span><Icon size={22} /></span><div><strong>{name}</strong><small>{detail}</small></div>{selectedLayer === name && <i>✓</i>}</button>)}
          </div>
          <div className="integration-core-wrap">
            <span className="column-label">AI Integration Core</span>
            <div className="integration-lines" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <div className="integration-core"><div><BrainCircuit size={43} /></div><strong>AI Integration Core</strong><span>{selectedLayer} selected</span><small>Multi-Omics Fusion<br />Machine Learning<br />Knowledge Graph</small></div>
          </div>
          <div className="analysis-column capabilities">
            <span className="column-label">Analysis Capabilities</span>
            {analyses.map(({ title, text, Icon, type }) => <article className="capability-row" key={title}><div className="capability-copy"><span><Icon size={18} /></span><div><strong>{title}</strong><small>{text}</small></div></div><MiniVisual type={type} /></article>)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
