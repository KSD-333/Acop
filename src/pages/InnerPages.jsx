import { useState } from 'react'
import { IMG, NEWS, C } from '../data.js'
import { Img, SH, Btn, Card, PageBanner, StatBar, NewsCard } from '../components/UI.jsx'

/* ── shared prose block ── */
const Prose = ({ children }) => <p style={{ color: C.gray600, lineHeight: 1.9, fontSize: 16, marginBottom: 18 }}>{children}</p>

/* ── Point list item ── */
const Pt = ({ text }) => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '11px 16px', background: C.gray50, borderRadius: 8, border: `1px solid ${C.gray200}`, marginBottom: 7 }}>
    <div style={{ width: 6, height: 6, background: C.g, borderRadius: '50%', flexShrink: 0, marginTop: 7 }} />
    <p style={{ color: C.gray700, fontSize: 14, lineHeight: 1.7 }}>{text}</p>
  </div>
)

/* ── Section block ── */
const SecBlock = ({ title, text, points }) => (
  <div style={{ marginBottom: 30 }}>
    <h3 style={{ fontWeight: 700, color: C.gray900, fontSize: 19, marginBottom: 14, paddingBottom: 10, borderBottom: `2px solid ${C.gs}` }}>{title}</h3>
    {points ? points.map((p, i) => <Pt key={i} text={p} />) : <Prose>{text}</Prose>}
  </div>
)

/* ══════════ ABOUT TRUST ══════════ */
export function AboutTrustPage({ navigate }) {
  return (
    <div>
      <PageBanner title="About Trust" crumb="About Us" bg={IMG.gallery[1]} onHome={() => navigate('home')} />
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
          <div>
            <SH tag="Our Foundation" title="Loknete Hon. Hanmantrao Patil Charitable Trust" mb={28} />
            <Prose>Adarsh College of Pharmacy is an initiative of Loknete Hon. Hanmantrao Patil Charitable Trust, Vita, which has scores of integrated educational institutes from Primary Schools to Secondary High-Schools, from Specialization Colleges to Vocational Degree Courses in and around Vita.</Prose>
            <Prose>The Trust is a symbiosis community of talented learners driven by an unwavering quest to achieve intellectual vigor and excellence, integrated in diversity in inculcating knowledge in the classroom and within community outreach.</Prose>
            <Prose>The core objective and ultimate goal is to shape futures through innovation and pioneering — fortifying the testimony of commitment to the citizens of this rural region.</Prose>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 8 }}>
              {[['🎯', 'Established', 'Decades of educational excellence'], ['🏫', 'Institutions', 'Primary to Post-Graduate level'], ['👥', 'Community', 'Serving rural Vita region'], ['🌱', 'Vision', 'Shape futures through innovation']].map(([ic, ti, tx]) => (
                <div key={ti} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: 18, background: C.gray50, borderRadius: 10, border: `1px solid ${C.gray200}` }}>
                  <span style={{ fontSize: 22 }}>{ic}</span>
                  <div><div style={{ fontWeight: 700, color: C.gray900, fontSize: 14, marginBottom: 3 }}>{ti}</div><div style={{ color: C.gray500, fontSize: 13 }}>{tx}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Img src={IMG.gallery[2]} alt="Trust" style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 16, marginBottom: 14 }} />
            <Img src={IMG.gallery[3]} alt="Campus" style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 16 }} />
          </div>
        </div>
      </section>
      <StatBar items={[{ v: '1980s', l: 'Trust Founded' }, { v: '20+', l: 'Institutions' }, { v: '50,000+', l: 'Students Shaped' }, { v: '30+', l: 'Years of Service' }]} />
    </div>
  )
}

/* ══════════ ABOUT INSTITUTE ══════════ */
export function AboutInstitutePage({ navigate }) {
  return (
    <div>
      <PageBanner title="About Institute" crumb="About Us" bg={IMG.gallery[0]} onHome={() => navigate('home')} />
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
          <div>
            <SH tag="Our Story" title="Adarsh College of Pharmacy, Vita" mb={28} />
            <Prose>Adarsh College of Pharmacy, Vita started in the year <strong>2013</strong> with the intent to impart quality education and training to the students from rural area. The college educates future Pharmacists to embrace knowledge and technology to optimize pharmacist-delivered patient care.</Prose>
            <Prose>ACOP is a dream come true — a long awaited need for technical education in rural area. The college provides high standards of teaching and support to students to help them achieve their goals.</Prose>
            <Prose>Indian Pharmaceutical Industries are rapidly growing, standing as the third largest industry in the world. ACOP trains students to produce competent Pharmacists with entrepreneurship and innovative skills.</Prose>
            <div style={{ background: C.gp, borderRadius: 14, padding: 28, border: `1px solid ${C.gm}`, marginTop: 8 }}>
              <h3 style={{ color: C.gd, fontWeight: 700, fontSize: 17, marginBottom: 16 }}>Four Core Principles</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {['Inform', 'Reform', 'Perform', 'Transform'].map((t, i) => (
                  <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#fff', padding: '11px 16px', borderRadius: 8, border: `1px solid ${C.gs}` }}>
                    <div style={{ width: 26, height: 26, background: C.g, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 12, flexShrink: 0 }}>{i + 1}</div>
                    <span style={{ fontWeight: 700, color: C.gray900 }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
              <Img src={IMG.infra} alt="Infra" style={{ width: '100%', height: 195, objectFit: 'cover', borderRadius: 12 }} />
              <Img src={IMG.events} alt="Events" style={{ width: '100%', height: 195, objectFit: 'cover', borderRadius: 12, marginTop: 24 }} />
            </div>
            <Img src={IMG.gallery[4]} alt="College" style={{ width: '100%', height: 215, objectFit: 'cover', borderRadius: 12 }} />
          </div>
        </div>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 32px 0', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
          {[['📍', 'Location', 'Bhavani Nagar, Kundal Road, Vita, Sangli – 415 311'], ['📅', 'Established', '2013'], ['🏛️', 'Affiliation', 'Shivaji University, Kolhapur'], ['✅', 'Approvals', 'AICTE, PCI, Govt. of Maharashtra']].map(([ic, ti, tx]) => (
            <div key={ti} style={{ background: C.gray50, borderRadius: 12, padding: 22, border: `1px solid ${C.gray200}`, textAlign: 'center' }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{ic}</div>
              <div style={{ fontWeight: 700, color: C.gray900, marginBottom: 6, fontSize: 14 }}>{ti}</div>
              <div style={{ color: C.gray500, fontSize: 13, lineHeight: 1.6 }}>{tx}</div>
            </div>
          ))}
        </div>
      </section>
      <StatBar items={[{ v: '8+', l: 'Years of Excellence' }, { v: '3', l: 'Programs Offered' }, { v: '1500+', l: 'Students Enrolled' }, { v: '100%', l: 'Placement Support' }]} />
    </div>
  )
}

/* ══════════ GENERIC MESSAGE PAGE ══════════ */
export function MessagePage({ navigate, title, crumb, name, desig, dept, paras, bg }) {
  return (
    <div>
      <PageBanner title={title} crumb={crumb || 'About Us'} bg={bg || IMG.gallery[1]} onHome={() => navigate('home')} />
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '260px 1fr', gap: 52, alignItems: 'start' }}>
          <div>
            <div style={{ background: C.gray100, borderRadius: 14, height: 270, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
              <div style={{ width: 88, height: 88, background: C.g, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 32 }}>{name.charAt(0)}</div>
            </div>
            <div style={{ background: C.gp, borderRadius: 12, padding: 20, border: `1px solid ${C.gm}`, textAlign: 'center' }}>
              <div style={{ fontWeight: 800, color: C.gray900, fontSize: 14, marginBottom: 4 }}>{name}</div>
              <div style={{ color: C.g, fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{desig}</div>
              {dept && <div style={{ color: C.gray500, fontSize: 12 }}>{dept}</div>}
            </div>
          </div>
          <div>
            <SH tag={crumb || 'About Us'} title={title} mb={28} />
            {paras.map((t, i) => <Prose key={i}>{t}</Prose>)}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ══════════ COURSE PAGE ══════════ */
export function CoursePage({ navigate, title, code, duration, intake, elig, desc, syllabus, bg }) {
  return (
    <div>
      <PageBanner title={title} sub={`${duration} • ${intake} Seats`} crumb="Courses" bg={bg || IMG.gallery[2]} onHome={() => navigate('home')} />
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 300px', gap: 52, alignItems: 'start' }}>
          <div>
            <SH tag="Program Details" title={title} mb={24} />
            {desc.map((t, i) => <Prose key={i}>{t}</Prose>)}
            <h3 style={{ fontWeight: 700, color: C.gray900, marginBottom: 14, fontSize: 18, marginTop: 32 }}>Subjects Covered</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 36 }}>
              {syllabus.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px', border: `1px solid ${C.gray200}`, borderRadius: 8, background: C.gray50 }}>
                  <div style={{ width: 6, height: 6, background: C.g, borderRadius: '50%', flexShrink: 0 }} />
                  <span style={{ color: C.gray700, fontSize: 14 }}>{s}</span>
                </div>
              ))}
            </div>
            <h3 style={{ fontWeight: 700, color: C.gray900, marginBottom: 14, fontSize: 18 }}>Campus Photos</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
              {IMG.gallery.slice(0, 3).map((src, i) => <Img key={i} src={src} alt="Campus" style={{ width: '100%', height: 155, objectFit: 'cover', borderRadius: 10 }} />)}
            </div>
          </div>
          <div>
            <Card style={{ padding: 26, marginBottom: 18 }}>
              <h3 style={{ fontWeight: 700, color: C.gray900, marginBottom: 18, fontSize: 16 }}>Quick Info</h3>
              {[['Course', code], ['Duration', duration], ['Intake', `${intake} Seats`], ['University', 'Shivaji University, Kolhapur'], ['Approved By', 'AICTE & PCI']].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.gray100}` }}>
                  <span style={{ color: C.gray500, fontSize: 13 }}>{l}</span>
                  <span style={{ color: C.gray900, fontWeight: 600, fontSize: 13, textAlign: 'right', maxWidth: 160 }}>{v}</span>
                </div>
              ))}
            </Card>
            <Card style={{ padding: 26, marginBottom: 18 }}>
              <h3 style={{ fontWeight: 700, color: C.gray900, marginBottom: 12, fontSize: 16 }}>Eligibility</h3>
              <p style={{ color: C.gray600, fontSize: 14, lineHeight: 1.8, margin: 0 }}>{elig}</p>
            </Card>
            <Btn href="https://forms.gle/rBu8PpqQ5xqfFq9h6" fullWidth>Apply Now</Btn>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ══════════ GENERIC INFO PAGE ══════════ */
export function InfoPage({ navigate, title, sub, crumb, bg, stats, secs, imgs }) {
  return (
    <div>
      <PageBanner title={title} sub={sub} crumb={crumb} bg={bg || IMG.gallery[0]} onHome={() => navigate('home')} />
      {stats && <StatBar items={stats} />}
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
          <div>
            {secs.map((s, i) => <SecBlock key={i} {...s} />)}
            <Btn href="https://forms.gle/rBu8PpqQ5xqfFq9h6" style={{ marginTop: 8 }}>Apply Now</Btn>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {(imgs || IMG.gallery.slice(0, 4)).map((src, i) => (
              <Img key={i} src={src} alt={`${title} ${i + 1}`} style={{ width: '100%', height: 175, objectFit: 'cover', borderRadius: 12 }} fallback={IMG.gallery[i % 6]} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ══════════ NEWS PAGE ══════════ */
export function NewsPage({ navigate }) {
  return (
    <div>
      <PageBanner title="Latest News & Events" sub="Stay updated with all activities at ACOP Vita" bg={IMG.events} onHome={() => navigate('home')} />
      <section style={{ padding: '80px 0', background: C.gray50 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(310px,1fr))', gap: 26 }}>
            {NEWS.map((n, i) => <NewsCard key={i} n={n} />)}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ══════════ GALLERY PAGE ══════════ */
export function GalleryPage({ navigate }) {
  const all = [...IMG.gallery, IMG.infra, IMG.events, IMG.bestpract, IMG.startup, IMG.alumni, IMG.pg, IMG.ug, IMG.donor]
  return (
    <div>
      <PageBanner title="Photo Gallery" sub="Moments from campus life at ACOP Vita" bg={IMG.gallery[0]} onHome={() => navigate('home')} />
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ columns: '3 260px', gap: 16 }}>
            {all.map((src, i) => (
              <div key={i} style={{ marginBottom: 16, borderRadius: 12, overflow: 'hidden', breakInside: 'avoid', cursor: 'pointer' }}>
                <Img src={src} alt={`Gallery ${i + 1}`} style={{ width: '100%', display: 'block', transition: 'transform .4s' }} fallback={IMG.gallery[0]} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ══════════ CONTACT PAGE ══════════ */
export function ContactPage({ navigate, title, course }) {
  return (
    <div>
      <PageBanner title={title || 'Contact Us'} crumb="Contact Us" bg={IMG.gallery[5]} onHome={() => navigate('home')} />
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
          <div>
            <SH tag="Get In Touch" title={`Contact – ${course || 'ACOP Vita'}`} mb={28} />
            {[['📍', 'Address', 'Bhavani Nagar, Kundal Road, Vita, Tal. Khanapur, Dist. Sangli, Maharashtra – 415 311'], ['☎', 'Phone', '+91 7755900899 | +91 7755900896'], ['✉', 'Email', 'support@acopvita.edu.in | acopvita@gmail.com'], ['📠', 'Fax', '02347-272850']].map(([ic, ti, tx]) => (
              <div key={ti} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', padding: 18, background: C.gray50, borderRadius: 10, border: `1px solid ${C.gray200}`, marginBottom: 12 }}>
                <div style={{ width: 42, height: 42, background: C.gp, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{ic}</div>
                <div><div style={{ fontWeight: 700, color: C.gray900, marginBottom: 3, fontSize: 14 }}>{ti}</div><div style={{ color: C.gray500, fontSize: 13, lineHeight: 1.6 }}>{tx}</div></div>
              </div>
            ))}
            <div style={{ borderRadius: 12, overflow: 'hidden', height: 220, marginTop: 8 }}>
              <Img src={IMG.map} alt="Map" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <div>
            <Card style={{ padding: 32 }}>
              <h3 style={{ fontWeight: 700, color: C.gray900, fontSize: 19, marginBottom: 22 }}>Send us a Message</h3>
              {['Full Name', 'Email Address', 'Phone Number', 'Subject'].map(pl => (
                <input key={pl} placeholder={pl} style={{ width: '100%', padding: '12px 15px', border: `1px solid ${C.gray200}`, borderRadius: 8, marginBottom: 14, fontFamily: 'inherit', fontSize: 15, outline: 'none', color: C.gray900 }}
                  onFocus={e => e.target.style.borderColor = C.g}
                  onBlur={e => e.target.style.borderColor = C.gray200} />
              ))}
              <textarea placeholder="Your Message" rows={5} style={{ width: '100%', padding: '12px 15px', border: `1px solid ${C.gray200}`, borderRadius: 8, marginBottom: 20, fontFamily: 'inherit', fontSize: 15, outline: 'none', resize: 'vertical', color: C.gray900 }}
                onFocus={e => e.target.style.borderColor = C.g}
                onBlur={e => e.target.style.borderColor = C.gray200} />
              <Btn fullWidth style={{ fontSize: 15, padding: 13 }}>Send Message</Btn>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ══════════ IQAC PAGE ══════════ */
export function IQACPage({ navigate }) {
  return (
    <div>
      <PageBanner title="IQAC" sub="Internal Quality Assurance Cell" bg={IMG.gallery[3]} onHome={() => navigate('home')} />
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
          <div>
            <SH tag="Quality Assurance" title="Internal Quality Assurance Cell" mb={24} />
            <Prose>The Internal Quality Assurance Cell (IQAC) at Adarsh College of Pharmacy, Vita was established to develop a quality system for conscious, consistent, and catalytic programmatic improvement in the overall performance of the institution.</Prose>
            <Prose>IQAC aims to channelize and systematize the efforts and measures of an institution towards academic excellence through internalization and institutionalization of best practices.</Prose>
            <h3 style={{ fontWeight: 700, color: C.gray900, marginBottom: 14, fontSize: 18, marginTop: 8 }}>Objectives of IQAC</h3>
            {['Develop quality benchmarks for academic and administrative activities', 'Facilitate creation of a learner-centric environment for quality education', 'Arrange for feedback from stakeholders on quality-related processes', 'Disseminate information on quality factors through various channels', 'Document best practices followed by the institution', 'Promote research and collaborative activities to enhance quality'].map((obj, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 16px', background: C.gray50, borderRadius: 8, border: `1px solid ${C.gray200}`, marginBottom: 8 }}>
                <div style={{ width: 22, height: 22, background: C.g, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 11, flexShrink: 0, marginTop: 1 }}>{i + 1}</div>
                <p style={{ color: C.gray700, fontSize: 14, lineHeight: 1.7 }}>{obj}</p>
              </div>
            ))}
          </div>
          <div>
            <Img src={IMG.gallery[2]} alt="IQAC" style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: 16, marginBottom: 18 }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[['📋', 'Annual Quality Reports', 'AQAR submitted yearly'], ['🔍', 'Academic Audit', 'Regular monitoring'], ['📊', 'Feedback System', 'Stakeholder feedback'], ['🏆', 'Best Practices', 'Documentation & sharing']].map(([ic, ti, tx]) => (
                <div key={ti} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: 16, background: C.gray50, borderRadius: 10, border: `1px solid ${C.gray200}` }}>
                  <span style={{ fontSize: 20 }}>{ic}</span>
                  <div><div style={{ fontWeight: 700, color: C.gray900, fontSize: 13, marginBottom: 2 }}>{ti}</div><div style={{ color: C.gray500, fontSize: 12 }}>{tx}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
