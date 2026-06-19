import { useState } from 'react'
import { ChevronRight, Network, Search, ZoomIn, ZoomOut } from 'lucide-react'
import { Reveal, SectionHeading } from './ui'

type GraphNode = { id: string; label: string; type: 'Gene' | 'Disease' | 'Drug' | 'Pathway' | 'Literature'; x: number; y: number; r?: number }

const nodes: GraphNode[] = [
  { id: 'egfr', label: 'EGFR', type: 'Gene', x: 330, y: 190, r: 34 },
  { id: 'lung', label: 'Lung Cancer', type: 'Disease', x: 505, y: 94, r: 34 },
  { id: 'osim', label: 'Osimertinib', type: 'Drug', x: 574, y: 216, r: 35 },
  { id: 'tp53', label: 'TP53', type: 'Gene', x: 173, y: 132 },
  { id: 'tumor', label: 'Tumor\nSuppression', type: 'Disease', x: 90, y: 232, r: 31 },
  { id: 'brca1', label: 'BRCA1', type: 'Gene', x: 194, y: 315 },
  { id: 'repair', label: 'DNA Repair', type: 'Pathway', x: 346, y: 354, r: 31 },
  { id: 'kras', label: 'KRAS', type: 'Gene', x: 466, y: 318 },
  { id: 'resistance', label: 'Drug\nResistance', type: 'Disease', x: 639, y: 329, r: 32 },
  { id: 'pik3ca', label: 'PIK3CA', type: 'Gene', x: 293, y: 66 },
  { id: 'pi3k', label: 'PI3K-AKT\nPathway', type: 'Pathway', x: 435, y: 31, r: 32 },
  { id: 'pmid1', label: 'PMID\n31200002', type: 'Literature', x: 78, y: 58, r: 28 },
  { id: 'pmid2', label: 'PMID\n34100077', type: 'Literature', x: 689, y: 112, r: 28 },
]

const edges = [
  ['egfr', 'lung', 'associates with'], ['egfr', 'osim', 'treated by'], ['tp53', 'tumor', 'regulates'], ['brca1', 'repair', 'involved in'],
  ['kras', 'resistance', 'confers'], ['pik3ca', 'pi3k', 'activates'], ['egfr', 'tp53', 'co-occurs'], ['egfr', 'kras', 'context'],
  ['egfr', 'repair', 'supports'], ['pmid1', 'egfr', 'evidence'], ['pmid2', 'lung', 'evidence'], ['pi3k', 'egfr', 'cross-talk'],
]

const colors = { Gene: '#1261f3', Disease: '#3a9b50', Drug: '#ef8d24', Pathway: '#7651e8', Literature: '#8b97aa' }
const fills = { Gene: '#edf4ff', Disease: '#eef9f0', Drug: '#fff5e9', Pathway: '#f4f0ff', Literature: '#f2f4f7' }

export default function KnowledgeGraph() {
  const [selected, setSelected] = useState('egfr')
  const selectedNode = nodes.find((node) => node.id === selected) ?? nodes[0]
  const nodeById = Object.fromEntries(nodes.map((node) => [node.id, node]))
  return (
    <section id="knowledge-graph" className="section">
      <div className="container">
        <Reveal><SectionHeading kicker="07" title="Biomedical Knowledge Graph" description="以 GraphRAG 串接基因、疾病、藥物、路徑與文獻，讓每個答案都能回到證據節點。" /></Reveal>
        <Reveal className="graph-workspace product-shell">
          <div className="graph-toolbar"><div className="graph-search"><Search size={16} /><span>Search genes, diseases, drugs…</span></div><div><button><ZoomOut size={15} /></button><span>100%</span><button><ZoomIn size={15} /></button></div></div>
          <div className="graph-layout">
            <aside className="graph-legend"><strong>Node types</strong>{Object.entries(colors).map(([type, color]) => <span key={type}><i style={{ background: color }} />{type}</span>)}<hr /><small>Click a node to inspect connected evidence.</small></aside>
            <div className="graph-canvas">
              <svg viewBox="0 0 760 410" role="img" aria-label="生物醫學知識圖譜">
                <defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#9fb1cb" /></marker></defs>
                <g className="graph-edges">{edges.map(([from, to, label], index) => { const a = nodeById[from]; const b = nodeById[to]; const mx = (a.x + b.x) / 2; const my = (a.y + b.y) / 2; return <g key={index}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} markerEnd="url(#arrow)" /><text x={mx} y={my - 5}>{label}</text></g> })}</g>
                <g className="graph-nodes">{nodes.map((node) => <g key={node.id} className={selected === node.id ? 'selected' : ''} onClick={() => setSelected(node.id)} role="button" tabIndex={0}><circle cx={node.x} cy={node.y} r={node.r ?? 27} fill={fills[node.type]} stroke={colors[node.type]} /><circle className="node-ring" cx={node.x} cy={node.y} r={(node.r ?? 27) + 5} fill="none" stroke={colors[node.type]} /><text x={node.x} y={node.y - (node.label.includes('\n') ? 5 : 0)}>{node.label.split('\n').map((line, index) => <tspan key={line} x={node.x} dy={index === 0 ? 0 : 13}>{line}</tspan>)}</text></g>)}</g>
              </svg>
            </div>
            <aside className="node-inspector">
              <div className="inspector-top"><span style={{ color: colors[selectedNode.type], background: fills[selectedNode.type] }}>{selectedNode.type}</span><Network size={19} /></div>
              <small>Selected entity</small><h3>{selectedNode.label.replace('\n', ' ')}</h3>
              <p>{selectedNode.type === 'Gene' ? 'Curated molecular entity connected to disease, treatment, pathway and publication evidence.' : 'Biomedical knowledge entity with traceable relationships across the evidence graph.'}</p>
              <div className="inspector-meta"><span>Connected entities<strong>{edges.filter(([a, b]) => a === selectedNode.id || b === selectedNode.id).length}</strong></span><span>Evidence score<strong>0.92</strong></span></div>
              <button>View neighbors <ChevronRight size={15} /></button>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
