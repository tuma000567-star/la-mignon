import { useState, useEffect } from 'react'
import './Header.css'

const PHONE = import.meta.env.VITE_PHONE || '0X-XXXX-XXXX'
const LINE_URL = import.meta.env.VITE_LINE_URL || '#'

export default function Header({ salonName = 'サロン名' }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { label: '成功実例', href: '#cases' },
    { label: 'キャンペーン', href: '#offer' },
    { label: '特徴', href: '#features' },
    { label: 'よくある質問', href: '#faq' },
    { label: '店舗情報', href: '#access' },
  ]

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        <a href="#top" className="header-logo">{salonName}</a>

        <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
          {navItems.map(item => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={`tel:${PHONE.replace(/-/g, '')}`} className="header-phone">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
            {PHONE}
          </a>
          <a href="#reservation" className="header-cta">
            無料予約
          </a>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="メニュー">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
