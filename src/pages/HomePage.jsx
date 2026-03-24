import { useState, useEffect } from 'react'
import { IMG, NEWS, HIGHLIGHTS, TESTIMONIALS, C } from '../data.js'
import { Img, SH, Btn, Card, NewsCard } from '../components/UI.jsx'

export default function HomePage({ navigate }) {
  const [slide, setSlide] = useState(0)
  const [tick, setTick] = useState(0)
  const [hl, setHl] = useState(0)
  const [ti, setTi] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % IMG.gallery.length), 4600)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setTick(s => (s + 1) % NEWS.length), 3200)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setTi(s => (s + 1) % TESTIMONIALS.length), 5500)
    return () => clearInterval(t)
  }, [])

  const tw = TESTIMONIALS[ti]

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', height: '88vh', minHeight: 520, overflow: 'hidden' }}>
        {IMG.gallery.map((src, i) => (
          <div key={i} style={{ position: 'absolute', inset: 0, opacity: i === slide ? 1 : 0, transition: 'opacity 1.5s ease' }}>
            <Img src={src} alt={`Slide ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ))}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(130deg,rgba(10,61,30,.84) 0%,rgba(10,61,30,.5) 55%,rgba(0,0,0,.2) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto', padding: '0 32px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ maxWidth: 620 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(22,163,74,.2)', border: '1px solid rgba(74,222,128,.4)', borderRadius: 30, padding: '5px 16px', marginBottom: 22 }}>
              <span style={{ width: 7, height: 7, background: C.acc, borderRadius: '50%', display: 'inline-block', animation: 'acopBlink 2s infinite' }} />
              <span style={{ color: C.acc, fontSize: 12, fontWeight: 700, letterSpacing: 1.4, textTransform: 'uppercase' }}>Admissions Open 2026–27</span>
            </div>
            <p style={{ color: 'rgba(180,255,210,.85)', fontSize: 13, fontWeight: 700, letterSpacing: 1.8, textTransform: 'uppercase', marginBottom: 12 }}>Best Pharmacy College</p>
            <h1 style={{ color: '#fff', fontFamily: "'Playfair Display',Georgia,serif", fontSize: 'clamp(2.6rem,6vw,4.2rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: 20 }}>
              ACOP <span style={{ color: C.acc }}>VITA</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,.8)', fontSize: 17, lineHeight: 1.8, marginBottom: 36, maxWidth: 520 }}>
              Adarsh College of Pharmacy, Vita — Imparting quality pharmaceutical education since <strong style={{ color: C.acc }}>2013</strong>.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Btn href="https://forms.gle/rBu8PpqQ5xqfFq9h6" style={{ fontSize: 15, padding: '13px 32px' }}>Discover More</Btn>
              <a href="https://www.youtube.com/watch?v=pRJhY35JDEg" target="_blank" rel="noreferrer"
                style={{ border: '2px solid rgba(255,255,255,.5)', color: '#fff', textDecoration: 'none', padding: '13px 32px', borderRadius: 8, fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}>
                ▶ Video Tour
              </a>
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8, zIndex: 3 }}>
          {IMG.gallery.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 28 : 8, height: 8, borderRadius: 4, background: i === slide ? C.acc : 'rgba(255,255,255,.45)', border: 'none', cursor: 'pointer', transition: 'all .35s', padding: 0 }} />
          ))}
        </div>
      </section>

      {/* ── NEWS TICKER ── */}
      <div style={{ background: C.g, padding: '11px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ background: 'rgba(0,0,0,.2)', color: '#fff', padding: '3px 14px', borderRadius: 4, fontWeight: 700, fontSize: 12, whiteSpace: 'nowrap' }}>📢 NEWS</span>
          <div key={tick} style={{ color: '#fff', fontWeight: 500, fontSize: 14, animation: 'acopSlideUp .5s ease' }}>
            {NEWS[tick].title} — {NEWS[tick].date}
          </div>
        </div>
      </div>

      {/* ── SERVICES ── */}
      <div style={{ background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', marginTop: -52, position: 'relative', zIndex: 10 }}>
            {[['Best Campus Life', IMG.icons[0]], ['Best in Academics', IMG.icons[1]], ['Hi-Tech Laboratories', IMG.icons[2]], ['Social Activities', IMG.icons[0]]].map(([title, icon], i) => (
              <div key={i} style={{ position: 'relative', overflow: 'hidden', cursor: 'default', borderRadius: i === 0 ? '14px 0 0 14px' : i === 3 ? '0 14px 14px 0' : 0 }}
                onMouseEnter={e => { e.currentTarget.querySelector('.svc-bg').style.transform = 'scale(1.08)'; e.currentTarget.querySelector('.svc-ov').style.background = 'rgba(15,95,46,.88)' }}
                onMouseLeave={e => { e.currentTarget.querySelector('.svc-bg').style.transform = 'scale(1)'; e.currentTarget.querySelector('.svc-ov').style.background = 'rgba(10,61,30,.72)' }}>
                <Img src={IMG.svcBg} alt="" className="svc-bg" style={{ width: '100%', height: 190, objectFit: 'cover', display: 'block', transition: 'transform .45s' }} />
                <div className="svc-ov" style={{ position: 'absolute', inset: 0, background: 'rgba(10,61,30,.72)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, transition: 'background .3s', padding: '0 12px' }}>
                  <Img src={icon} alt={title} style={{ width: 42, height: 42, objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
                  <span style={{ color: '#fff', fontWeight: 700, fontSize: 14, textAlign: 'center' }}>{title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section style={{ padding: '90px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}>
          <div>
            <SH tag="ACOP VITA" title="Welcome to Adarsh College of Pharmacy" mb={28} />
            <p style={{ color: C.gray600, lineHeight: 1.9, fontSize: 16, marginBottom: 20 }}>
              Adarsh College of Pharmacy, Vita was started in the year <strong style={{ color: C.gray900 }}>2013</strong> with the intent to impart quality Pharmacy education and training to the students from rural area. Working on four principles:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 32 }}>
              {['Inform', 'Reform', 'Perform', 'Transform'].map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 18px', border: `1px solid ${C.gm}`, borderRadius: 8, background: C.gp }}>
                  <div style={{ width: 8, height: 8, background: C.g, borderRadius: '50%', flexShrink: 0 }} />
                  <span style={{ fontWeight: 700, color: '#14532d', fontSize: 14 }}>{t}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 36, marginBottom: 36 }}>
              {[{ v: '8+', l: 'Years of Glory' }, { v: '1500+', l: 'Students' }, { v: '100%', l: 'Placement' }].map(s => (
                <div key={s.l}>
                  <div style={{ fontSize: '2.1rem', fontWeight: 800, color: C.g, lineHeight: 1 }}>{s.v}</div>
                  <div style={{ color: C.gray500, fontSize: 13, marginTop: 4 }}>{s.l}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <Btn onClick={() => navigate('institute')}>Read More</Btn>
              <Btn outline onClick={() => navigate('bpharm')}>Our Courses</Btn>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Img src={IMG.pg} alt="PG" style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 12 }} />
            <Img src={IMG.ug} alt="UG" style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 12, marginTop: 32 }} />
          </div>
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      <section style={{ padding: '90px 0', background: C.gray50 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
          <SH tag="Student Life at ACOP" title="Complete your Graduation with Top Highlights" center />
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 24 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {HIGHLIGHTS.map((h, i) => (
                <button key={i} onClick={() => setHl(i)}
                  style={{ background: hl === i ? C.g : '#fff', color: hl === i ? '#fff' : C.gray700, border: hl === i ? 'none' : `1px solid ${C.gray200}`, borderRadius: 10, padding: '14px 20px', textAlign: 'left', fontWeight: hl === i ? 700 : 500, fontSize: 14.5, cursor: 'pointer', transition: 'all .22s', display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'inherit', boxShadow: hl === i ? '0 4px 16px rgba(22,163,74,.25)' : 'none' }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: hl === i ? '#fff' : C.gm, flexShrink: 0 }} />
                  {h.title}
                </button>
              ))}
            </div>
            <div key={hl} style={{ borderRadius: 16, overflow: 'hidden', position: 'relative', animation: 'acopFade .4s ease' }}>
              <Img src={HIGHLIGHTS[hl].img} alt={HIGHLIGHTS[hl].title} style={{ width: '100%', height: 360, objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,61,30,.88) 0%,transparent 50%)' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 32 }}>
                <h3 style={{ color: '#fff', fontWeight: 700, fontSize: 22, marginBottom: 8 }}>{HIGHLIGHTS[hl].title}</h3>
                <p style={{ color: 'rgba(255,255,255,.82)', fontSize: 15, lineHeight: 1.75, margin: 0 }}>{HIGHLIGHTS[hl].desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VIDEO + ADMISSION ── */}
      <section style={{ padding: '90px 0', background: C.gdp }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <a href="https://www.youtube.com/watch?v=pRJhY35JDEg" target="_blank" rel="noreferrer"
            style={{ display: 'block', position: 'relative', borderRadius: 16, overflow: 'hidden', textDecoration: 'none' }}>
            <Img src="https://images.weserv.nl/?url=img.youtube.com/vi/pRJhY35JDEg/maxresdefault.jpg" alt="Video Tour"
              style={{ width: '100%', height: 280, objectFit: 'cover', display: 'block' }} fallback={IMG.gallery[2]} />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.38)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 68, height: 68, background: C.g, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, color: '#fff', paddingLeft: 6 }}>▶</div>
            </div>
            <div style={{ position: 'absolute', bottom: 14, left: 14 }}>
              <span style={{ background: 'rgba(22,163,74,.9)', color: '#fff', padding: '5px 14px', borderRadius: 6, fontSize: 13, fontWeight: 600 }}>Take a Video Tour at ACOP Vita</span>
            </div>
          </a>
          <div>
            <p style={{ color: C.acc, fontWeight: 700, letterSpacing: 2, fontSize: 11.5, textTransform: 'uppercase', marginBottom: 12 }}>Admission Enquiry</p>
            <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 700, color: '#fff', marginBottom: 18 }}>Join Adarsh College of Pharmacy</h2>
            <p style={{ color: 'rgba(255,255,255,.78)', lineHeight: 1.85, fontSize: 15.5, marginBottom: 32 }}>
              In our comprehensive, holistic admission process, we consider student's academic background as well as pursuits &amp; interests outside the classroom.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Btn href="https://forms.gle/rBu8PpqQ5xqfFq9h6">Apply Now</Btn>
              <Btn href="https://manage.acopvita.edu.in/uploads/DataUploadandGenerate/6901a6552c104_fra_fee_details_25-26_20251029105957.pdf" outline style={{ borderColor: 'rgba(255,255,255,.4)', color: '#fff' }}>FRA – Fee Structure</Btn>
              <Btn href="https://manage.acopvita.edu.in/uploads/DataUploadandGenerate/6957f8f886ef9_fra_proposal_20260102222728.pdf" outline style={{ borderColor: 'rgba(255,255,255,.4)', color: '#fff' }}>FRA Proposal 2026-27</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* ── ACCREDITATIONS ── */}
      <section style={{ padding: '36px 0', background: '#fff', borderTop: `1px solid ${C.gray200}`, overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 40, animation: 'acopScroll 30s linear infinite', width: 'max-content', alignItems: 'center' }}>
          {[...IMG.accred, ...IMG.accred].map((src, i) => (
            <Img key={i} src={src} alt="" style={{ height: 46, width: 'auto', objectFit: 'contain', filter: 'grayscale(15%)' }} />
          ))}
        </div>
      </section>

      {/* ── ALUMNI / TESTIMONIALS ── */}
      <section style={{ padding: '90px 0', background: C.gray50 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Img src={IMG.donor} alt="APSAA" style={{ width: '100%', height: 420, objectFit: 'cover', borderRadius: 16, display: 'block' }} />
            <div style={{ position: 'absolute', bottom: 24, right: -16, background: C.g, borderRadius: 14, padding: '20px 28px', boxShadow: '0 12px 40px rgba(22,163,74,.3)' }}>
              <div style={{ color: '#fff', fontWeight: 800, fontSize: 21 }}>APSAA</div>
              <div style={{ color: 'rgba(255,255,255,.8)', fontSize: 13, marginTop: 2 }}>Alumni Association</div>
            </div>
          </div>
          <div>
            <SH tag="Connect with APSAA" title="Alumni Association" mb={24} />
            <p style={{ color: C.gray600, lineHeight: 1.85, fontSize: 15.5, marginBottom: 28 }}>
              Alumni Association aims to foster interactions and reinforce the bonds between alumni and the Institute through activities, programs and services.
            </p>
            <div key={ti} style={{ background: '#fff', borderRadius: 12, padding: 28, border: `1px solid ${C.gm}`, marginBottom: 20, animation: 'acopFade .4s ease' }}>
              <p style={{ color: C.gray600, lineHeight: 1.8, fontSize: 15, fontStyle: 'italic', margin: '0 0 18px' }}>"{tw.text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 44, height: 44, background: C.g, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 16, flexShrink: 0 }}>{tw.av}</div>
                <div>
                  <div style={{ fontWeight: 700, color: C.gray900, fontSize: 14 }}>{tw.name}</div>
                  <div style={{ color: C.g, fontSize: 13, fontWeight: 500 }}>{tw.role}</div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
              {TESTIMONIALS.map((_, i) => <button key={i} onClick={() => setTi(i)} style={{ width: i === ti ? 24 : 8, height: 8, borderRadius: 4, background: i === ti ? C.g : C.gm, border: 'none', cursor: 'pointer', transition: 'all .3s', padding: 0 }} />)}
            </div>
            <Btn href="https://forms.gle/pSqN6RfmbLwSAUZJA">Join APSAA</Btn>
          </div>
        </div>
      </section>

      {/* ── NEWS ── */}
      <section style={{ padding: '90px 0', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 12 }}>
            <SH tag="News Update" title="Latest News & Events" mb={0} />
            <Btn outline onClick={() => navigate('news')}>View All →</Btn>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: 24 }}>
            {NEWS.slice(0, 6).map((n, i) => <NewsCard key={i} n={n} />)}
          </div>
        </div>
      </section>

      {/* ── MAP ── */}
      <section style={{ padding: '0 0 90px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.gray200}`, height: 380 }}>
            <Img src={IMG.map} alt="Map" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </section>
    </div>
  )
}
