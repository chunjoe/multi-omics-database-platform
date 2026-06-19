import { ArrowRight, BrainCircuit, HeartPulse, LockKeyhole } from 'lucide-react'
import { Brand, Reveal } from './ui'

export default function CTAFooter() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <>
      <section id="contact" className="cta-section section">
        <div className="container"><Reveal className="cta-panel"><div className="cta-pattern" aria-hidden="true" /><h2>打造下一代 AI 驅動的多體學資料平台</h2><p>從資料整合、知識圖譜、AI 文獻問答到精準醫療分析，協助研究單位與醫療團隊加速轉譯醫學與臨床決策。</p><div><button className="button button-primary">Request Demo <ArrowRight size={17} /></button><button className="button button-secondary" onClick={() => go('dashboard')}>View Dashboard <ArrowRight size={17} /></button></div></Reveal></div>
      </section>
      <footer className="site-footer"><div className="container footer-main"><Brand /><div className="footer-pillars"><span><HeartPulse size={18} />Precision Medicine</span><span><BrainCircuit size={18} />AI Research</span><span><LockKeyhole size={18} />Secure Data Platform</span></div></div><div className="container footer-bottom"><span>© 2026 Multi-Omics Database Platform.</span><span>Concept demo · Mock data only</span></div></footer>
    </>
  )
}
