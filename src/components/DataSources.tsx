import { BookOpenText, Database, Dna, FileLock2, FlaskConical, HeartPulse, Network, Waves } from 'lucide-react'
import { Reveal, SectionHeading } from './ui'

const sources = [
  { Icon: Dna, en: 'Genomics', zh: '基因體資料', text: '變異、拷貝數與全基因體定序資料。', color: 'blue' },
  { Icon: Waves, en: 'Transcriptomics', zh: '轉錄體資料', text: 'RNA 表現、splicing 與單細胞訊號。', color: 'teal' },
  { Icon: FlaskConical, en: 'Proteomics', zh: '蛋白體資料', text: '蛋白表現、修飾與交互作用網絡。', color: 'orange' },
  { Icon: Network, en: 'Metabolomics', zh: '代謝體資料', text: '代謝物定量與生化路徑變化。', color: 'purple' },
  { Icon: HeartPulse, en: 'Clinical Data', zh: '臨床資料', text: '去識別化表型、治療與結果資料。', color: 'blue' },
  { Icon: BookOpenText, en: 'Literature Evidence', zh: '文獻證據', text: '論文、試驗與臨床指引的證據鏈。', color: 'teal' },
  { Icon: Database, en: 'Public Database', zh: '公開資料庫', text: '連結可信任的生醫公開知識來源。', color: 'purple' },
  { Icon: FileLock2, en: 'Internal Research Data', zh: '內部研究資料', text: '以權限控管納入專案與機構資料。', color: 'orange' },
]

export default function DataSources() {
  return (
    <section id="data-sources" className="section section-tint data-sources-section">
      <div className="container">
        <Reveal><SectionHeading kicker="02" title="Data Sources" description="以一致的資料模型串接從分子訊號到臨床證據的八類來源。" align="center" /></Reveal>
        <div className="source-grid">
          {sources.map(({ Icon, en, zh, text, color }) => (
            <Reveal className="source-card" key={en}>
              <div className={`source-icon icon-${color}`}><Icon size={25} /></div>
              <h3>{en}</h3>
              <strong>{zh}</strong>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
