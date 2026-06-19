import { useState } from 'react'
import { ArrowUpRight, BrainCircuit, BookOpen, Check, Paperclip, Send, Sparkles } from 'lucide-react'
import { aiCitations } from '../data/mockData'
import { Reveal, SectionHeading } from './ui'

export default function AIResearchAssistant() {
  const [question, setQuestion] = useState('請分析 EGFR mutation 與肺癌標靶治療反應的關係。')
  const [submitted, setSubmitted] = useState(question)
  const [copied, setCopied] = useState(false)

  const submit = () => {
    if (question.trim()) setSubmitted(question.trim())
  }

  return (
    <section id="ai-assistant" className="section section-tint ai-section">
      <div className="container">
        <Reveal><SectionHeading kicker="08" title="AI Research Assistant" description="用自然語言探索多體學證據，並保留關聯基因、藥物、分析建議與文獻引用。" /></Reveal>
        <Reveal className="ai-workspace product-shell">
          <aside className="conversation-list">
            <button className="new-chat"><Sparkles size={16} />New conversation</button>
            <span>Today</span><button className="active">EGFR mutation 與肺癌標靶治療</button>
            <span>Recent</span><button>PI3K pathway in breast cancer</button><button>Immunotherapy biomarkers</button><button>TP53 mutation impact</button>
          </aside>
          <div className="conversation-main">
            <div className="assistant-topbar"><div><span><BrainCircuit size={19} /></span><div><strong>Evidence Assistant</strong><small>Research use only · Mock response</small></div></div><button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1600) }}>{copied ? <Check size={15} /> : <BookOpen size={15} />}{copied ? 'Saved' : 'Save evidence'}</button></div>
            <div className="message-user"><p>{submitted}</p><span>Demo user</span></div>
            <div className="message-ai">
              <div className="ai-avatar"><Sparkles size={18} /></div>
              <div className="answer-card">
                <span className="answer-label">Summary</span>
                <p>EGFR activating mutations, especially exon 19 deletion and L858R, are associated with improved response to EGFR tyrosine kinase inhibitors in non-small cell lung cancer.</p>
                <div className="answer-facts">
                  <div><span>Related Genes</span><p><i>EGFR</i><i>TP53</i><i>MET</i></p></div>
                  <div><span>Related Drugs</span><p><i className="drug">Osimertinib</i><i className="drug">Erlotinib</i><i className="drug">Gefitinib</i></p></div>
                  <div className="evidence-grade"><span>Evidence Level</span><strong>A</strong><small>High quality evidence</small></div>
                </div>
                <div className="suggested-analysis"><Sparkles size={17} /><div><strong>Suggested Analysis</strong><p>Compare treatment response across EGFR mutation subtypes and integrate transcriptomic pathway activation scores.</p></div></div>
                <span className="answer-label evidence-title">Literature Evidence</span>
                <div className="citation-grid">{aiCitations.map((citation) => <article key={citation.pmid}><div><span>PMID</span><strong>{citation.pmid}</strong></div><h4>{citation.journal}</h4><p>{citation.year} · {citation.type}</p><button>View details <ArrowUpRight size={13} /></button></article>)}</div>
              </div>
            </div>
            <div className="chat-composer"><button aria-label="附加檔案"><Paperclip size={18} /></button><input value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') submit() }} placeholder="Ask a biomedical research question…" /><button className="send-button" onClick={submit} aria-label="送出問題"><Send size={17} /></button></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
