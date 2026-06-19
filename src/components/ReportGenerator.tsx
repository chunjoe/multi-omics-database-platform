import { useState } from 'react'
import { Bot, Check, ChevronDown, ClipboardList, FileDown, FileSpreadsheet, FlaskConical, Layers3, LoaderCircle, Sparkles, UserRound } from 'lucide-react'
import { reportPreview } from '../data/mockData'
import { Reveal, SectionHeading } from './ui'

const modules = ['Genomics (WES/WGS)', 'Transcriptomics (RNA-seq)', 'Proteomics', 'Metabolomics', 'Clinical Phenotype']

export default function ReportGenerator() {
  const [mode, setMode] = useState<'Patient' | 'Cohort'>('Patient')
  const [selectedModules, setSelectedModules] = useState(modules.slice(0, 3))
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(true)
  const [exported, setExported] = useState('')

  const toggleModule = (module: string) => setSelectedModules((current) => current.includes(module) ? current.filter((item) => item !== module) : [...current, module])
  const generate = () => {
    setGenerating(true); setGenerated(false)
    setTimeout(() => { setGenerating(false); setGenerated(true) }, 900)
  }
  const exportReport = (format: string) => { setExported(format); setTimeout(() => setExported(''), 1800) }

  return (
    <section id="reports" className="section">
      <div className="container">
        <Reveal><SectionHeading kicker="09" title="Report Generator" description="把 cohort、分子發現、證據摘要與 AI interpretation 組合成可分享的研究報告。" /></Reveal>
        <Reveal className="report-workspace product-shell">
          <aside className="report-settings">
            <div className="report-panel-title"><span><ClipboardList size={19} /></span><div><strong>Report Configuration</strong><small>Choose dataset and analysis modules</small></div></div>
            <div className="field-group"><label>1 · 選擇對象</label><div className="segmented"><button className={mode === 'Patient' ? 'active' : ''} onClick={() => setMode('Patient')}><UserRound size={15} />Patient</button><button className={mode === 'Cohort' ? 'active' : ''} onClick={() => setMode('Cohort')}><Layers3 size={15} />Cohort</button></div></div>
            <label className="select-field"><span>{mode} ID</span><button>{mode === 'Patient' ? reportPreview.patient : reportPreview.cohort}<ChevronDown size={15} /></button></label>
            <div className="field-group module-selector"><label>2 · 選擇分析模組</label>{modules.map((module, index) => <button key={module} onClick={() => toggleModule(module)}><span className={`module-icon module-${index}`}><FlaskConical size={15} /></span><strong>{module}</strong><i className={selectedModules.includes(module) ? 'checked' : ''}>{selectedModules.includes(module) && <Check size={13} />}</i></button>)}</div>
            <div className="generate-actions"><label>3 · 產生報告</label><button onClick={generate} className="generate-clinical">{generating ? <LoaderCircle className="spin-slow" size={17} /> : <FileDown size={17} />}產生 Clinical Summary</button><button onClick={generate} className="generate-research"><FileSpreadsheet size={17} />產生 Research Summary</button><button onClick={generate} className="generate-ai"><Bot size={17} />產生 AI Interpretation</button></div>
          </aside>
          <div className={`report-preview ${generating ? 'is-loading' : ''}`}>
            <div className="preview-top"><div><span>Report Preview</span><strong>{mode === 'Patient' ? 'Precision Oncology Summary' : 'Cohort Research Summary'}</strong></div>{generated && <span className="report-ready"><Check size={13} />報告已更新</span>}</div>
            <section className="preview-section preview-blue"><h3><UserRound size={16} />Patient / Cohort Summary</h3><dl><div><dt>{mode} ID</dt><dd>{mode === 'Patient' ? reportPreview.patient : reportPreview.cohort}</dd></div><div><dt>Selected Modules</dt><dd>{selectedModules.length}</dd></div><div><dt>Report Date</dt><dd>2026-06-20</dd></div></dl></section>
            <section className="preview-section preview-teal"><h3><Sparkles size={16} />Detected Biomarkers</h3><table><thead><tr><th>Biomarker</th><th>Finding</th><th>Relevance</th></tr></thead><tbody>{reportPreview.biomarkers.map((item) => <tr key={item.name}><td>{item.name}</td><td>{item.finding}</td><td><span className={`relevance relevance-${item.relevance.toLowerCase()}`}>{item.relevance}</span></td></tr>)}</tbody></table></section>
            <section className="preview-section preview-orange"><h3><Layers3 size={16} />Pathway Findings</h3><ul>{reportPreview.pathways.map((item, index) => <li key={item}><span>{item}</span><strong>{index === 2 ? 'Moderate' : 'Activated'}</strong></li>)}</ul></section>
            <div className="preview-two-col"><section className="preview-section preview-purple"><h3>Evidence Summary</h3><p>{reportPreview.evidence}</p></section><section className="preview-section preview-purple"><h3>AI Interpretation</h3><p>{reportPreview.interpretation}</p></section></div>
            <div className="report-export"><span>{exported && `${exported} 匯出完成`}</span><button onClick={() => exportReport('PDF')}><FileDown size={15} />匯出 PDF</button><button onClick={() => exportReport('Excel')}><FileSpreadsheet size={15} />匯出 Excel</button></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
