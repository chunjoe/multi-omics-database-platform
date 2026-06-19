import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Brand } from './ui'

const links = [
  ['Platform', 'platform'],
  ['Data Sources', 'data-sources'],
  ['Dashboard', 'dashboard'],
  ['AI Assistant', 'ai-assistant'],
  ['Security', 'security'],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand compact />
        <nav className={open ? 'nav-open' : ''} aria-label="主要導覽">
          {links.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
        </nav>
        <button className="button button-primary header-cta" onClick={() => scrollTo('contact')}>Request Demo</button>
        <button className="menu-toggle" aria-expanded={open} aria-label="切換導覽" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
