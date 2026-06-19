import { useState } from 'react'
import {
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Activity, BookOpen, Bot, Dna, FlaskConical, LayoutDashboard, RefreshCw, TestTubes, Users, Waypoints } from 'lucide-react'
import { diseaseDistribution, mutationFrequency, omicsCoverage, pathwayEnrichment, sampleTypeBreakdown, summaryMetrics } from '../data/mockData'
import { MiniSparkline, Reveal, SectionHeading } from './ui'

const iconMap = {
  patients: Users,
  samples: TestTubes,
  genes: Dna,
  variants: Waypoints,
  publications: BookOpen,
  ai: Bot,
}

const tabs = ['Overview', 'Disease intelligence', 'Pathway explorer']

function DonutChart({ data, center, label }: { data: { name: string; value: number; color: string }[]; center: string; label: string }) {
  return (
    <div className="donut-wrap">
      <ResponsiveContainer width="100%" height={196}>
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={56} outerRadius={78} paddingAngle={1.5} stroke="none">
            {data.map((entry) => <Cell fill={entry.color} key={entry.name} />)}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#dfe7f4', fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="donut-center"><strong>{center}</strong><span>{label}</span></div>
    </div>
  )
}

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('Overview')

  return (
    <section id="dashboard" className="section dashboard-section">
      <div className="container">
        <Reveal><SectionHeading kicker="03" title="Dashboard Preview" description="跨資料層即時掌握 cohort 規模、資料覆蓋與關鍵生物醫學訊號。" /></Reveal>
        <Reveal className="product-shell dashboard-shell">
          <aside className="preview-sidebar" aria-label="儀表板側欄">
            <div className="mini-brand"><span><Dna size={20} /></span><strong>MODP</strong></div>
            {[LayoutDashboard, Users, Dna, Activity, BookOpen, Bot].map((Icon, index) => (
              <button className={index === 0 ? 'active' : ''} key={index} aria-label={`功能 ${index + 1}`}><Icon size={18} /></button>
            ))}
          </aside>
          <div className="dashboard-main">
            <div className="workspace-bar">
              <div><span className="workspace-code">MO</span><strong>Precision Oncology Workspace</strong></div>
              <div className="workspace-tools"><span>Synced 2 min ago</span><button aria-label="重新整理"><RefreshCw size={16} /></button></div>
            </div>
            <div className="dashboard-tabs" role="tablist">
              {tabs.map((tab) => <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>{tab}</button>)}
            </div>
            <div className="metrics-grid">
              {summaryMetrics.map((metric) => {
                const Icon = iconMap[metric.icon as keyof typeof iconMap]
                return (
                  <article className="metric-card" key={metric.label}>
                    <div className="metric-top"><span className="metric-icon" style={{ color: metric.color, backgroundColor: `${metric.color}12` }}><Icon size={19} /></span><em>{metric.trend}</em></div>
                    <p>{metric.label}</p><strong>{metric.display}</strong>
                    <MiniSparkline color={metric.color} />
                  </article>
                )
              })}
            </div>
            <div className="dashboard-grid dashboard-grid-top">
              <article className="chart-panel">
                <div className="panel-heading"><h3>Disease Distribution</h3><span>Patients by cohort</span></div>
                <div className="chart-split"><DonutChart data={diseaseDistribution} center="12,486" label="Patients" /><ul className="chart-legend">{diseaseDistribution.slice(0, 5).map((item) => <li key={item.name}><i style={{ background: item.color }} />{item.name}<b>{item.value}%</b></li>)}</ul></div>
              </article>
              <article className="chart-panel">
                <div className="panel-heading"><h3>Omics Coverage</h3><span>Data availability</span></div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={omicsCoverage} margin={{ left: -20, right: 8, top: 10 }}>
                    <CartesianGrid stroke="#eef2f7" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#65738b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#65738b' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#dfe7f4', fontSize: 12 }} />
                    <Bar dataKey="available" stackId="a" fill="#0aa7a7" radius={[0, 0, 3, 3]} />
                    <Bar dataKey="partial" stackId="a" fill="#4c8df6" />
                    <Bar dataKey="unavailable" stackId="a" fill="#d9e2ef" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </article>
              <article className="chart-panel">
                <div className="panel-heading"><h3>Mutation Frequency</h3><span>Top genes in cohort</span></div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={mutationFrequency} margin={{ left: -22, right: 8, top: 10 }}>
                    <CartesianGrid stroke="#eef2f7" vertical={false} />
                    <XAxis dataKey="gene" tick={{ fontSize: 10, fill: '#65738b' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#65738b' }} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: '#f7f9fc' }} contentStyle={{ borderRadius: 12, borderColor: '#dfe7f4', fontSize: 12 }} />
                    <Bar dataKey="value" radius={[5, 5, 0, 0]}>{mutationFrequency.map((_, index) => <Cell key={index} fill={index === 0 ? '#f28c28' : '#1261f3'} />)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </article>
            </div>
            <div className="dashboard-grid dashboard-grid-bottom">
              <article className="chart-panel">
                <div className="panel-heading"><h3>Pathway Enrichment Analysis</h3><span>-log10(FDR)</span></div>
                <ResponsiveContainer width="100%" height={232}>
                  <BarChart data={pathwayEnrichment} layout="vertical" margin={{ left: 28, right: 18 }}>
                    <CartesianGrid stroke="#eef2f7" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 10, fill: '#65738b' }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="pathway" width={105} tick={{ fontSize: 10, fill: '#65738b' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#dfe7f4', fontSize: 12 }} />
                    <Bar dataKey="value" fill="#367ef1" radius={[0, 5, 5, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </article>
              <article className="chart-panel sample-chart">
                <div className="panel-heading"><h3>Sample Type Breakdown</h3><span>38,912 total samples</span></div>
                <div className="chart-split"><DonutChart data={sampleTypeBreakdown} center="38,912" label="Samples" /><ul className="chart-legend">{sampleTypeBreakdown.map((item) => <li key={item.name}><i style={{ background: item.color }} />{item.name}<b>{item.value}%</b></li>)}</ul></div>
              </article>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
