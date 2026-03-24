import { useState } from 'react'
import { NAV, IMG, C } from '../data.js'
import { Img } from './UI.jsx'

export default function Navbar({ navigate, currentPage, scrolled }) {
  const [open, setOpen] = useState(null)
  const [mob, setMob] = useState(false)

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 900,
      background: scrolled ? 'rgba(255,255,255,.97)' : '#fff',
      backdropFilter: 'blur(18px)',
      boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,.08)' : '0 1px 0 #e5e7eb',
      transition: 'box-shadow .3s',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 66 }}>
        <button onClick={() => navigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, lineHeight: 0 }}>
          <Img src={IMG.logo} alt="ACOP Vita" style={{ height: 48, width: 'auto', objectFit: 'contain' }} />
        </button>

        {/* Desktop */}
        <div className="hide-mobile" style={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {NAV.map(item => (
            <div key={item.label} style={{ position: 'relative' }}
              onMouseEnter={() => item.sub && setOpen(item.label)}
              onMouseLeave={() => setOpen(null)}>
              <button
                onClick={() => !item.sub && navigate(item.page)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 3,
                  padding: '6px 9px', color: currentPage === item.page ? C.g : C.gray700,
                  background: 'none', border: 'none', cursor: item.sub ? 'default' : 'pointer',
                  fontWeight: currentPage === item.page ? 700 : 500,
                  fontSize: 12.5, borderRadius: 6, fontFamily: 'inherit',
                  transition: 'color .15s', whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { if (!item.sub) e.currentTarget.style.color = C.g }}
                onMouseLeave={e => { e.currentTarget.style.color = currentPage === item.page ? C.g : C.gray700 }}>
                {item.label}{item.sub && <span style={{ fontSize: 8, opacity: .5 }}>▾</span>}
              </button>
              {item.sub && open === item.label && (
                <div style={{ position: 'absolute', top: '100%', left: 0, background: '#fff', borderRadius: 10, boxShadow: '0 16px 48px rgba(0,0,0,.12)', border: `1px solid ${C.gray200}`, padding: '6px 0', minWidth: 230, zIndex: 999 }}>
                  {item.sub.map(s => (
                    <button key={s.label}
                      onClick={() => { navigate(s.page); setOpen(null) }}
                      style={{ display: 'block', width: '100%', padding: '10px 18px', color: C.gray700, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, textAlign: 'left', fontFamily: 'inherit', transition: 'all .15s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = C.gp; e.currentTarget.style.color = C.g; e.currentTarget.style.paddingLeft = '24px' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = C.gray700; e.currentTarget.style.paddingLeft = '18px' }}>
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href="https://forms.gle/rBu8PpqQ5xqfFq9h6" target="_blank" rel="noreferrer"
            style={{ marginLeft: 8, background: C.g, color: '#fff', textDecoration: 'none', padding: '8px 16px', borderRadius: 8, fontWeight: 600, fontSize: 12.5, whiteSpace: 'nowrap', transition: 'background .2s' }}
            onMouseEnter={e => e.currentTarget.style.background = C.gd}
            onMouseLeave={e => e.currentTarget.style.background = C.g}>
            Apply Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMob(v => !v)}
          style={{ display: 'none', background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: C.gray700 }}
          className="show-mobile">☰</button>
      </div>

      {/* Mobile menu */}
      {mob && (
        <div style={{ background: '#fff', borderTop: `1px solid ${C.gray200}`, padding: '10px 24px 18px', maxHeight: '80vh', overflowY: 'auto' }}>
          {NAV.map(item => (
            <div key={item.label}>
              <button
                onClick={() => { if (!item.sub) { navigate(item.page); setMob(false) } }}
                style={{ display: 'block', width: '100%', padding: '11px 0', borderBottom: `1px solid ${C.gray100}`, color: C.gray700, background: 'none', border: 'none', cursor: 'pointer', fontSize: 15, textAlign: 'left', fontFamily: 'inherit', fontWeight: 500 }}>
                {item.label}
              </button>
              {item.sub && item.sub.map(s => (
                <button key={s.label}
                  onClick={() => { navigate(s.page); setMob(false) }}
                  style={{ display: 'block', width: '100%', padding: '9px 0 9px 16px', borderBottom: `1px solid ${C.gray100}`, color: C.gray500, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, textAlign: 'left', fontFamily: 'inherit' }}>
                  › {s.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </nav>
  )
}
