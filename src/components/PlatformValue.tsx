import { BrainCircuit, DatabaseZap, ScanSearch, ShieldCheck } from 'lucide-react'
import { Reveal, SectionHeading } from './ui'

const values = [
  { Icon: DatabaseZap, title: '多體學資料整合', text: '整合基因體、轉錄體、蛋白體、代謝體與臨床資料，建立跨資料層的研究與分析基礎。', color: 'blue' },
  { Icon: ScanSearch, title: '精準醫療分析', text: '支援疾病分型、治療反應分析、生物標記探索與患者 cohort 分析。', color: 'teal' },
  { Icon: BrainCircuit, title: 'AI 文獻與證據輔助', text: '透過 RAG 與 GraphRAG 整合論文證據、公開資料庫、臨床知識與內部研究資料。', color: 'orange' },
  { Icon: ShieldCheck, title: '安全合規資料平台', text: '支援角色權限、稽核紀錄、資料去識別化、隱私治理與安全 API 存取。', color: 'purple' },
]

export default function PlatformValue() {
  return (
    <section id="platform" className="section value-section">
      <div className="container">
        <Reveal><SectionHeading kicker="01" title="Platform Value" description="把分散的多體學資料、證據與分析工作流，收斂成可追溯、可協作的研究平台。" align="center" /></Reveal>
        <div className="value-rail">
          {values.map(({ Icon, title, text, color }, index) => (
            <Reveal className="value-item" key={title}>
              <div className={`icon-disc icon-${color}`}><Icon size={25} /></div>
              <span className="value-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
