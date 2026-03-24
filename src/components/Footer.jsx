import { IMG, C } from '../data.js'
import { Img } from './UI.jsx'

export default function Footer({ navigate }) {
  const lnk = (page, label) => (
    <button key={label} onClick={() => navigate(page)}
      style={{ display: 'block', color: 'rgba(255,255,255,.62)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: 9, fontSize: 13.5, textAlign: 'left', fontFamily: 'inherit', padding: 0, transition: 'color .2s' }}
      onMouseEnter={e => e.currentTarget.style.color = C.acc}
      onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.62)'}>
      {label}
    </button>
  )

  return (
    <footer style={{ background: C.gdp, color: 'rgba(255,255,255,.72)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 32px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          <div>
            <Img src={IMG.logo} alt="ACOP" style={{ height: 50, width: 'auto', objectFit: 'contain', marginBottom: 18, filter: 'brightness(0) invert(1)' }} />
            <p style={{ lineHeight: 1.85, fontSize: 14, maxWidth: 280, marginBottom: 22 }}>
              Adarsh College of Pharmacy, Vita — started in 2013 to impart quality education to students from rural areas.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[['ERP', 'https://portal.vmedulife.com/public/auth/#/login/adarsh-pharmacy-vita'], ['IQAC', 'https://acopvita.edu.in/iqac.php'], ['SIF', 'https://manage.acopvita.edu.in/uploads/DataUploadandGenerate/69b68779d2c00_sif_document_20260315154833.pdf']].map(([l, h]) => (
                <a key={l} href={h} target="_blank" rel="noreferrer"
                  style={{ background: 'rgba(22,163,74,.25)', color: C.acc, padding: '5px 13px', borderRadius: 6, fontSize: 12, textDecoration: 'none', fontWeight: 600 }}>{l}</a>
              ))}
            </div>
          </div>

          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 15, marginBottom: 18 }}>About Us</div>
            {[['trust','About Trust'],['institute','About Institute'],['principal',"Principal's Message"],['hod',"HOD's Message"],['gov','Governance']].map(([p,l]) => lnk(p,l))}
          </div>

          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Courses</div>
            {[['dpharm','D. Pharmacy'],['bpharm','B. Pharmacy'],['mpharm','M. Pharmacy']].map(([p,l]) => lnk(p,l))}
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 15, marginTop: 22, marginBottom: 14 }}>Quick Links</div>
            {[['bplace','T&P'],['balum','Alumni'],['news','News & Events'],['gallery','Gallery'],['iqac','IQAC']].map(([p,l]) => lnk(p,l))}
          </div>

          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Contact</div>
            {[['✉','support@acopvita.edu.in'],['☎','+91 7755900899'],['📍','Vita, Sangli – 415 311'],['📠','02347-272850']].map(([ic,tx],i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 13 }}>
                <span style={{ fontSize: 14, marginTop: 1, flexShrink: 0 }}>{ic}</span>
                <span style={{ fontSize: 13, lineHeight: 1.65 }}>{tx}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,.1)', padding: '20px 0', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, fontSize: 13 }}>
          <span>© 2026 All Rights Reserved. Adarsh College of Pharmacy, Vita</span>
          <span>Developed by <a href="https://aitrcvita.edu.in" target="_blank" rel="noreferrer" style={{ color: C.acc, textDecoration: 'none' }}>AITRC Vita</a></span>
        </div>
      </div>
    </footer>
  )
}
