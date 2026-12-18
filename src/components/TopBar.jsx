import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

export default function TopBar({ onBook }) {
  const [open, setOpen] = useState(false)
  const links = [['Services', '#services'], ['Our story', '#story'], ['The team', '#team'], ['Journal', '#gallery']]
  const close = () => setOpen(false)
  return (
    <header className="header">
      <a className="brand" href="#home" onClick={close}>
        <span className="brand-mark">S<span>.</span></span>
        <span className="brand-name">SALON <small>GENTLEMEN</small></span>
      </a>
      <nav className={`nav ${open ? 'nav-open' : ''}`}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={close}>{label}</a>)}
        <button className="mobile-book" onClick={() => { close(); onBook() }}>Book a visit <ArrowUpRight size={16}/></button>
      </nav>
      <div className="header-actions">
        <button className="header-book" onClick={onBook}>Book appointment <ArrowUpRight size={15}/></button>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </header>
  )
}
