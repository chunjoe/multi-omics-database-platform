import { useMemo, useState } from 'react'
import { Download, Filter, Search, SlidersHorizontal, Users } from 'lucide-react'
import { patientSamples } from '../data/mockData'
import { Reveal, SectionHeading, StatusBadge } from './ui'

export default function PatientSampleTable() {
  const [query, setQuery] = useState('')
  const [disease, setDisease] = useState('All')
  const [status, setStatus] = useState('All')

  const diseases = ['All', ...Array.from(new Set(patientSamples.map((item) => item.disease)))]
  const filtered = useMemo(() => patientSamples.filter((row) => {
    const searchable = `${row.patientId} ${row.sampleId} ${row.disease} ${row.omics}`.toLowerCase()
    return searchable.includes(query.toLowerCase()) && (disease === 'All' || row.disease === disease) && (status === 'All' || row.status === status)
  }), [query, disease, status])

  return (
    <section id="patients" className="section section-tint">
      <div className="container">
        <Reveal><SectionHeading kicker="04" title="Patient & Sample Management" description="以去識別化 mock data 展示 cohort 搜尋、樣本狀態與多體學資料覆蓋。" /></Reveal>
        <Reveal className="data-workspace">
          <div className="workspace-titlebar">
            <div><span className="workspace-icon"><Users size={19} /></span><div><strong>Patient Registry</strong><small>{patientSamples.length.toLocaleString()} demo records</small></div></div>
            <button className="button button-compact button-secondary"><Download size={15} />Export View</button>
          </div>
          <div className="table-tabs"><button className="active">Patients</button><button>Samples</button><button>Consent</button><button>Data Uploads</button></div>
          <div className="table-controls">
            <label className="search-control"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search Patient ID, Sample ID, disease…" /></label>
            <label className="select-control"><span>Disease Type</span><select value={disease} onChange={(e) => setDisease(e.target.value)}>{diseases.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="select-control"><span>Analysis Status</span><select value={status} onChange={(e) => setStatus(e.target.value)}><option>All</option><option>Completed</option><option>Processing</option><option>Pending</option></select></label>
            <button className="icon-button" aria-label="更多篩選器"><SlidersHorizontal size={17} /></button>
          </div>
          <div className="table-scroll">
            <table className="data-table patient-table">
              <thead><tr><th>Patient ID</th><th>Sample ID</th><th>Disease Type</th><th>Stage</th><th>Age</th><th>Sex</th><th>Sample Type</th><th>Omics Data</th><th>Sequencing Platform</th><th>Analysis Status</th></tr></thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.sampleId}>
                    <td><button className="table-link">{row.patientId}</button></td><td>{row.sampleId}</td><td>{row.disease}</td><td>{row.stage}</td><td>{row.age}</td><td>{row.sex}</td><td>{row.sampleType}</td><td><span className="omics-cell">{row.omics}</span></td><td>{row.platform}</td><td><StatusBadge status={row.status} /></td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan={10}><div className="empty-state"><Filter size={20} /><strong>沒有符合的資料</strong><span>請調整搜尋條件或篩選器。</span></div></td></tr>}
              </tbody>
            </table>
          </div>
          <div className="table-footer"><span>Showing {filtered.length} of {patientSamples.length} mock records</span><div><button disabled>‹</button><button className="active">1</button><button>2</button><button>3</button><button>›</button></div></div>
        </Reveal>
      </div>
    </section>
  )
}
