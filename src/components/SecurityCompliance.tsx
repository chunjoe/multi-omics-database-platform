import { BookCheck, Fingerprint, FileKey2, KeyRound, LockKeyhole, ScrollText, ShieldCheck, UserRoundCheck } from 'lucide-react'
import { auditLogs } from '../data/mockData'
import { Reveal, SectionHeading, StatusBadge } from './ui'

const capabilities = [
  { Icon: UserRoundCheck, title: 'Role-Based Access Control', color: 'orange' },
  { Icon: ScrollText, title: 'Audit Log', color: 'blue' },
  { Icon: Fingerprint, title: 'De-identification', color: 'teal' },
  { Icon: ShieldCheck, title: 'ISO 27001 Ready', color: 'blue' },
  { Icon: BookCheck, title: 'ISO 29100 Privacy Management', color: 'teal' },
  { Icon: LockKeyhole, title: 'Data Encryption', color: 'orange' },
  { Icon: KeyRound, title: 'Secure API Access', color: 'purple' },
  { Icon: FileKey2, title: 'Consent Management', color: 'purple' },
]

export default function SecurityCompliance() {
  return (
    <section id="security" className="section section-tint security-section">
      <div className="container">
        <Reveal><SectionHeading kicker="10" title="Security & Compliance" description="從權限、稽核到資料治理，讓敏感資料在可控、可追溯的邊界內被使用。" /></Reveal>
        <Reveal className="security-workspace product-shell">
          <div className="security-rail">{capabilities.map(({ Icon, title, color }) => <article key={title}><span className={`icon-${color}`}><Icon size={19} /></span><strong>{title}</strong></article>)}</div>
          <div className="audit-header"><div><span><ScrollText size={18} /></span><div><strong>Audit Log</strong><small>系統操作紀錄 · Mock activity</small></div></div><button>Last 24 hours</button></div>
          <div className="table-scroll"><table className="data-table audit-table"><thead><tr><th>User</th><th>Action</th><th>Module</th><th>Timestamp</th><th>Status</th></tr></thead><tbody>{auditLogs.map((log, index) => <tr key={index}><td>{log.user}</td><td>{log.action}</td><td>{log.module}</td><td>{log.timestamp}</td><td><StatusBadge status={log.status} /></td></tr>)}</tbody></table></div>
        </Reveal>
      </div>
    </section>
  )
}
