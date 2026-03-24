import { C } from '../data.js'

export default function Topbar() {
  return (
    <div style={{ background: C.gdp, color: 'rgba(255,255,255,.75)', fontSize: 13, padding: '7px 0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
        <div style={{ display: 'flex', gap: 22 }}>
          <a href="mailto:support@acopvita.edu.in" style={{ color: 'rgba(255,255,255,.75)', textDecoration: 'none' }}>✉ support@acopvita.edu.in</a>
          <a href="tel:+917755900899" style={{ color: 'rgba(255,255,255,.75)', textDecoration: 'none' }}>☎ +91 7755900899</a>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            ['ERP Login', 'https://portal.vmedulife.com/public/auth/#/login/adarsh-pharmacy-vita'],
            ['SIF', 'https://manage.acopvita.edu.in/uploads/DataUploadandGenerate/69b68779d2c00_sif_document_20260315154833.pdf'],
          ].map(([l, h]) => (
            <a key={l} href={h} target="_blank" rel="noreferrer"
              style={{ background: 'rgba(255,255,255,.12)', color: 'rgba(255,255,255,.88)', textDecoration: 'none', padding: '3px 13px', borderRadius: 4, fontSize: 12, transition: 'background .2s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,.12)'}>
              {l}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
