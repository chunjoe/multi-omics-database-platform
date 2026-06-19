import Header from './components/Header'
import Hero from './components/Hero'
import PlatformValue from './components/PlatformValue'
import DataSources from './components/DataSources'
import DashboardPreview from './components/DashboardPreview'
import PatientSampleTable from './components/PatientSampleTable'
import GeneVariantExplorer from './components/GeneVariantExplorer'
import MultiOmicsAnalysis from './components/MultiOmicsAnalysis'
import KnowledgeGraph from './components/KnowledgeGraph'
import AIResearchAssistant from './components/AIResearchAssistant'
import ReportGenerator from './components/ReportGenerator'
import SecurityCompliance from './components/SecurityCompliance'
import CTAFooter from './components/CTAFooter'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <PlatformValue />
        <DataSources />
        <DashboardPreview />
        <PatientSampleTable />
        <GeneVariantExplorer />
        <MultiOmicsAnalysis />
        <KnowledgeGraph />
        <AIResearchAssistant />
        <ReportGenerator />
        <SecurityCompliance />
        <CTAFooter />
      </main>
    </div>
  )
}
