import { useState } from 'react'
import { C, IMG } from '../data.js'

/* ── Img with fallback ── */
export function Img({ src, alt, style, fallback, className }) {
  const [err, setErr] = useState(false)
  return (
    <img
      src={err ? (fallback || IMG.gallery[0]) : src}
      alt={alt || ''}
      style={style}
      className={className}
      onError={() => setErr(true)}
      loading="lazy"
    />
  )
}

/* ── Section Heading ── */
export function SH({ tag, title, center, mb = 44 }) {
  return (
    <div style={{ marginBottom: mb, textAlign: center ? 'center' : 'left' }}>
      <p style={{ color: C.g, fontWeight: 700, letterSpacing: 2, fontSize: 11.5, textTransform: 'uppercase', marginBottom: 10 }}>{tag}</p>
      <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 700, color: C.gray900, textAlign: center ? 'center' : 'left' }}>{title}</h2>
      <div style={{ width: 50, height: 3, background: C.g, borderRadius: 2, marginTop: 14, marginLeft: center ? 'auto' : 0, marginRight: center ? 'auto' : 0 }} />
    </div>
  )
}

/* ── Button ── */
export function Btn({ href, onClick, children, outline, style: sx, fullWidth }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 6, padding: '11px 26px', borderRadius: 8, fontWeight: 600, fontSize: 14.5,
    textDecoration: 'none', cursor: 'pointer', border: 'none', transition: 'all .22s',
    fontFamily: 'inherit', width: fullWidth ? '100%' : undefined, ...sx,
  }
  const solid = { ...base, background: C.g, color: '#fff' }
  const outlineS = { ...base, background: 'transparent', border: `2px solid ${C.g}`, color: C.g }
  const s = outline ? outlineS : solid

  const he = (e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = outline ? C.g : C.gd; e.currentTarget.style.color = '#fff' }
  const hl = (e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = outline ? 'transparent' : C.g; e.currentTarget.style.color = outline ? C.g : '#fff' }

  return href
    ? <a href={href} target="_blank" rel="noreferrer" style={s} onMouseEnter={he} onMouseLeave={hl}>{children}</a>
    : <button style={s} onClick={onClick} onMouseEnter={he} onMouseLeave={hl}>{children}</button>
}

/* ── Card ── */
export function Card({ children, hover, style: sx }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      style={{ background: '#fff', borderRadius: 14, border: `1px solid ${C.gray200}`, overflow: 'hidden', transition: 'all .25s', ...(hover && hov ? { transform: 'translateY(-5px)', boxShadow: '0 16px 48px rgba(0,0,0,.1)' } : {}), ...sx }}
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => hover && setHov(false)}
    >{children}</div>
  )
}

/* ── Page Banner ── */
export function PageBanner({ title, sub, crumb, bg, onHome }) {
  return (
    <div style={{ position: 'relative', height: 260, overflow: 'hidden', flexShrink: 0 }}>
      <Img src={bg || IMG.gallery[0]} alt={title} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(10,61,30,.88),rgba(15,95,46,.65))' }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: 32 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10, fontSize: 13, color: 'rgba(255,255,255,.6)' }}>
          <button onClick={onHome} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,.6)', cursor: 'pointer', fontSize: 13 }}>Home</button>
          <span>/</span>
          {crumb && <><span>{crumb}</span><span>/</span></>}
          <span style={{ color: C.acc }}>{title}</span>
        </div>
        <h1 style={{ color: '#fff', fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(1.8rem,4vw,2.7rem)', fontWeight: 700, margin: 0 }}>{title}</h1>
        {sub && <p style={{ color: 'rgba(255,255,255,.78)', marginTop: 8, fontSize: 15.5, maxWidth: 540 }}>{sub}</p>}
      </div>
    </div>
  )
}

/* ── Stat Bar ── */
export function StatBar({ items }) {
  return (
    <div style={{ background: C.gdp, padding: '52px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: `repeat(${items.length},1fr)`, gap: 24, textAlign: 'center' }}>
        {items.map(s => (
          <div key={s.l}>
            <div style={{ fontSize: '2.3rem', fontWeight: 800, color: C.acc, lineHeight: 1, marginBottom: 8 }}>{s.v}</div>
            <div style={{ color: 'rgba(255,255,255,.7)', fontSize: 14 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── News Card ── */
export function NewsCard({ n }) {
  return (
    <Card hover>
      <div style={{ height: 195, overflow: 'hidden' }}>
        <Img src={n.img} alt={n.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} fallback={IMG.gallery[0]} />
      </div>
      <div style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ background: C.gp, color: '#15803d', fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 4 }}>Admin</span>
          <span style={{ color: C.gray400, fontSize: 12 }}>{n.date}</span>
        </div>
        <h3 style={{ color: C.gray900, fontWeight: 700, fontSize: 14.5, lineHeight: 1.5, margin: '0 0 10px' }}>{n.title}</h3>
        <a href={`https://www.acopvita.edu.in/fetch_newsandenvents.php?uid=${n.uid}`} target="_blank" rel="noreferrer"
          style={{ color: C.g, fontSize: 13, fontWeight: 600 }}>Read More →</a>
      </div>
    </Card>
  )
}
