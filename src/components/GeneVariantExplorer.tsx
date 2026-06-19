import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BookOpenText, Dna, ExternalLink, Search, Sparkles } from 'lucide-react'
import { geneVariants, mutationFrequency } from '../data/mockData'
import { Reveal, SectionHeading } from './ui'

const popularGenes = ['TP53', 'BRCA1', 'EGFR', 'KRAS', 'PIK3CA']

export default function GeneVariantExplorer() {
  const [query, setQuery] = useState('')
  const [selectedGene, setSelectedGene] = useState('EGFR')

  const filteredVariants = useMemo(() => {
    const normalized = query.trim().toUpperCase()
    if (normalized) return geneVariants.filter((item) => `${item.gene} ${item.disease} ${item.variant}`.toUpperCase().includes(normalized))
    return geneVariants
  }, [query])

  const selectGene = (gene: string) => {
    setSelectedGene(gene)
    setQuery(gene)
  }

  return (
    <section id="variants" className="section">
      <div className="container">
        <Reveal><SectionHeading kicker="05" title="Gene & Variant Explorer" description="從 cohort 頻率到治療關聯與文獻證據，建立可追溯的變異判讀工作流。" /></Reveal>
        <Reveal className="variant-workspace product-shell">
          <div className="variant-toolbar">
            <label className="gene-search"><Dna size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search gene symbol, disease, or variant…" /><button aria-label="搜尋"><Search size={17} /></button></label>
            <div className="gene-tags"><span>Popular genes</span>{popularGenes.map((gene) => <button className={selectedGene === gene ? 'active' : ''} key={gene} onClick={() => selectGene(gene)}>{gene}</button>)}</div>
          </div>
          <div className="variant-overview">
            <article className="chart-panel variant-chart">
              <div className="panel-heading"><h3>Mutation Frequency</h3><span>Cohort: solid tumors · n=2,541</span></div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={mutationFrequency} margin={{ left: -15, right: 12, top: 14 }}>
                  <CartesianGrid stroke="#eef2f7" vertical={false} />
                  <XAxis dataKey="gene" tick={{ fontSize: 11, fill: '#65738b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#65738b' }} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: 12, borderColor: '#dfe7f4', fontSize: 12 }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>{mutationFrequency.map((item) => <Cell key={item.gene} fill={item.gene === selectedGene ? '#f28c28' : '#246fe5'} opacity={item.gene === selectedGene ? 1 : 0.82} />)}</Bar>
                </BarChart>
              </ResponsiveContainer>
            </article>
            <aside className="variant-insight">
              <div className="insight-icon"><Sparkles size={22} /></div>
              <span>Selected gene</span><h3>{selectedGene}</h3>
              <p>{selectedGene === 'EGFR' ? 'Receptor tyrosine kinase with established predictive value in non-small cell lung cancer.' : 'Curated molecular evidence across clinical cohorts and public knowledge sources.'}</p>
              <dl><div><dt>Evidence links</dt><dd>148</dd></div><div><dt>Associated drugs</dt><dd>12</dd></div><div><dt>Active cohorts</dt><dd>7</dd></div></dl>
            </aside>
          </div>
          <div className="table-title"><div><BookOpenText size={18} /><div><strong>Biomedical Interpretation</strong><small>Mock evidence records for product demonstration</small></div></div><span>{filteredVariants.length} evidence records</span></div>
          <div className="table-scroll">
            <table className="data-table variant-table">
              <thead><tr><th>Gene</th><th>Disease</th><th>Variant</th><th>Clinical Significance</th><th>Drug Association</th><th>Evidence Level</th><th>Literature References</th></tr></thead>
              <tbody>{filteredVariants.map((row) => <tr key={`${row.gene}-${row.variant}`} className={row.gene === selectedGene ? 'selected-row' : ''}><td><button className="gene-link" onClick={() => setSelectedGene(row.gene)}>{row.gene}</button></td><td>{row.disease}</td><td>{row.variant}</td><td><span className="significance-tag">{row.significance}</span></td><td>{row.drug}</td><td><span className={`evidence-level level-${row.level.toLowerCase()}`}>{row.level}</span></td><td><button className="pmid-link">{row.literature}<ExternalLink size={12} /></button></td></tr>)}</tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
