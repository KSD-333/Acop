import { useState, useEffect } from 'react'
import { IMG } from './data.js'
import Topbar from './components/Topbar.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import {
  AboutTrustPage, AboutInstitutePage, MessagePage,
  CoursePage, InfoPage, NewsPage, GalleryPage,
  ContactPage, IQACPage
} from './pages/InnerPages.jsx'

export default function App() {
  const [page, setPage] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  const navigate = (pg) => {
    setPage(pg)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const renderPage = () => {
    switch (page) {
      case 'home':      return <HomePage navigate={navigate} />
      case 'trust':     return <AboutTrustPage navigate={navigate} />
      case 'institute': return <AboutInstitutePage navigate={navigate} />

      case 'founder': return <MessagePage navigate={navigate}
        title="Founder President's Message" crumb="About Us" bg={IMG.gallery[1]}
        name="Hon. Sadashivrao (Bhau) Patil" desig="Founder President" dept="Loknete Hanmantrao Patil Charitable Trust, Vita"
        paras={['It gives me immense pleasure to welcome you to Adarsh College of Pharmacy, Vita. When we established this institution, our dream was to bring quality pharmaceutical education to the doorsteps of rural youth who otherwise had to travel far and wide for higher education.','The Loknete Hanmantrao Patil Charitable Trust has always believed in the transformative power of education. Adarsh College of Pharmacy is a testament to that belief — a modern institution equipped with state-of-the-art facilities, dedicated faculty, and a curriculum that prepares students for the demands of the global pharmaceutical industry.','I am proud to see how our students have gone on to make a mark in reputed pharmaceutical companies across India and abroad. This success reinforces our commitment to continue investing in quality education.','My vision for ACOP is to make it a center of excellence in pharmaceutical education and research. I urge all students to make the most of the opportunities available here.']}
      />

      case 'president': return <MessagePage navigate={navigate}
        title="President's Message" crumb="About Us" bg={IMG.gallery[2]}
        name="Hon. Vaibhav (Dada) Patil" desig="President" dept="Loknete Hanmantrao Patil Charitable Trust"
        paras={['I extend a warm welcome to all students, parents, and well-wishers of Adarsh College of Pharmacy, Vita. Our college stands as a beacon of quality pharmaceutical education in the Sangli district of Maharashtra.','Under the guidance of our dedicated faculty and administration, ACOP Vita has grown from strength to strength since its establishment in 2013. We have maintained our commitment to academic excellence while ensuring that students from rural backgrounds get equal opportunities to succeed.','The pharmaceutical sector is one of the most dynamic and important industries in India. Our graduates are well-equipped with theoretical knowledge, practical skills, and the professional attitude needed to thrive.','We continue to strengthen our ties with the pharmaceutical industry through MOUs, internships, and placement drives. I encourage students to uphold the values of hard work, integrity, and compassion.']}
      />

      case 'exdir': return <MessagePage navigate={navigate}
        title="Executive Director's Message" crumb="About Us" bg={IMG.gallery[3]}
        name="Executive Director" desig="Executive Director" dept="Loknete Hanmantrao Patil Charitable Trust"
        paras={['It is my privilege to serve as Executive Director of the Loknete Hanmantrao Patil Charitable Trust and to oversee the continued growth of Adarsh College of Pharmacy, Vita.','Our institution has been built on the foundations of academic rigor, practical training, and holistic development. True pharmacy education develops the judgment, empathy, and skills to contribute meaningfully to patient care and public health.','ACOP Vita\'s curriculum is regularly updated in consultation with industry experts to ensure our graduates are job-ready from day one. Our laboratories are equipped with modern pharmaceutical instruments.','I invite you to explore all that ACOP Vita has to offer, and I look forward to welcoming you into our community of learners and achievers.']}
      />

      case 'principal': return <MessagePage navigate={navigate}
        title="Principal's Message" crumb="About Us" bg={IMG.gallery[4]}
        name="Dr. N.S. Mahajan" desig="Principal" dept="Adarsh College of Pharmacy, Vita"
        paras={['On behalf of the faculty and staff of Adarsh College of Pharmacy, Vita, I extend a heartfelt welcome to all students and prospective learners. ACOP Vita is not merely a college — it is a community dedicated to nurturing future pharmacy professionals.','Since our establishment in 2013, we have consistently worked to provide a learning environment that combines academic excellence with character building. Our faculty members bring both academic expertise and industry experience to the classroom.','Our college is proud to be affiliated to Shivaji University, Kolhapur and approved by AICTE and PCI. We offer D. Pharmacy, B. Pharmacy, and M. Pharmacy programs designed to meet the highest standards.','ACOP graduates are working in Cipla, Zydus Cadila, TSC, Cognizant, and many others — a testament to the quality of education we impart.']}
      />

      case 'hod': return <MessagePage navigate={navigate}
        title="HOD's Message" crumb="About Us" bg={IMG.gallery[5]}
        name="Head of Department" desig="HOD – Pharmaceutics" dept="Adarsh College of Pharmacy, Vita"
        paras={['As Head of Department, I am committed to ensuring that every student receives quality education in pharmaceutical sciences that prepares them for both the professional world and further research.','Our department faculty includes specialists in Pharmaceutics, Pharmaceutical Chemistry, Pharmacology, and Pharmacognosy. Each faculty member brings deep subject knowledge and passion for teaching.','We emphasize both theory and practical training. Students regularly participate in industrial visits, guest lectures, seminars, and workshops with exposure to the latest pharmaceutical industry developments.','The department actively encourages student participation in research activities, startup incubation, and innovation.']}
      />

      case 'dpharm': return <CoursePage navigate={navigate}
        title="D. Pharmacy" code="D.Pharm" duration="2 Years" intake="60" bg={IMG.gallery[0]}
        elig="Passed 10+2 (HSC) with Physics, Chemistry, Biology/Mathematics with minimum 45% aggregate marks (40% for reserved category)."
        desc={['D. Pharmacy is a 2-year full-time diploma program recognized by the Pharmacy Council of India (PCI), preparing students with fundamental pharmaceutical knowledge and practical skills.','The curriculum covers Pharmaceutics, Pharmaceutical Chemistry, Pharmacognosy, Pharmacology, Human Anatomy & Physiology, and Community Pharmacy with hands-on laboratory training.','Graduates can pursue registration as a Pharmacist with the Maharashtra Pharmacy Council and work in retail pharmacies, hospitals, and pharmaceutical companies.']}
        syllabus={['Pharmaceutics','Pharmaceutical Chemistry','Pharmacognosy','Pharmacology','Human Anatomy & Physiology','Health Education','Biochemistry','Clinical Pathology','Community Pharmacy','Hospital Pharmacy','Drug Store Management','Pharmaceutical Jurisprudence']}
      />

      case 'bpharm': return <CoursePage navigate={navigate}
        title="B. Pharmacy" code="B.Pharm" duration="4 Years" intake="100" bg={IMG.gallery[1]}
        elig="Passed 10+2 with Physics, Chemistry, Biology/Mathematics. Admission through MHT-CET/NEET. DTE Code: PH6820."
        desc={['B. Pharmacy is a 4-year undergraduate degree program affiliated to Shivaji University, Kolhapur with an intake of 100 seats — the flagship program of ACOP Vita.','The course follows a semester-based pattern. Students are trained in pharmaceutical sciences, drug formulation, quality control, pharmacokinetics, and clinical pharmacy.','ACOP graduates have been placed in Cipla, Zydus Cadila, TSC, Cognizant, Midlab, Sun Pharma, and many leading pharmaceutical companies.']}
        syllabus={['Pharmaceutical Chemistry','Pharmaceutics','Pharmacology','Pharmacognosy','Pharmaceutical Analysis','Clinical Pharmacy','Pharmaceutical Biotechnology','Industrial Pharmacy','Biopharmaceutics','Drug Regulatory Affairs','Pharmaceutical Management','Research Methodology']}
      />

      case 'mpharm': return <CoursePage navigate={navigate}
        title="M. Pharmacy" code="M.Pharm" duration="2 Years" intake="15" bg={IMG.gallery[2]}
        elig="B. Pharmacy degree with minimum 55% aggregate marks. Admission through GPAT/NEET PG score."
        desc={['M. Pharmacy is a 2-year postgraduate degree providing advanced knowledge and research training in pharmaceutical sciences with focus on Pharmaceutics.','Students engage in independent research under the guidance of experienced faculty, leading to a dissertation. The program fosters critical thinking and advanced subject knowledge.','Post M. Pharmacy, graduates can pursue Ph.D. programs, work as R&D scientists, or join academic institutions as faculty members.']}
        syllabus={['Advanced Pharmaceutics','Novel Drug Delivery Systems','Pharmaceutical Technology','Quality Assurance','Regulatory Affairs','Biopharmaceutics & PK','Research Methodology','Statistical Analysis','Industrial Training','Dissertation Work','Literature Review','Seminar Presentations']}
      />

      case 'dstu': case 'bstu': return <InfoPage navigate={navigate}
        title={page === 'dstu' ? 'D. Pharmacy – Students' : 'B. & M. Pharmacy – Students'}
        crumb="Students" bg={IMG.events}
        stats={[{v:'1500+',l:'Total Students'},{v:'60+',l:'Events Annually'},{v:'100%',l:'Participation'},{v:'3',l:'Programs'}]}
        imgs={[IMG.infra, IMG.events, IMG.gallery[0], IMG.gallery[1]]}
        secs={[{title:'Student Council',text:'The Student Council at ACOP Vita is an elected body that represents student interests and organizes various co-curricular and extracurricular activities throughout the academic year.'},{title:'Student Achievements',points:['Winners at Takshay National Level Dance Competition','Participation in Inter-University Cultural Events','Anti-Ragging Poster & Slogan Competition winners','Best performances in NSS Activities','Active participation in GPAT coaching']},{title:'Academic Resources',points:['Well-stocked central library with e-resources','Hi-tech computer laboratory','Pharmaceutics, Chemistry, Pharmacology labs','E-learning through ERP portal']}]}
      />

      case 'dstart': case 'bstart': return <InfoPage navigate={navigate}
        title="Startup & Innovation" crumb="Startup & Innovation" bg={IMG.startup}
        stats={[{v:'5+',l:'Startups Incubated'},{v:'20+',l:'Innovations'},{v:'3',l:'Industry MOUs'},{v:'100+',l:'Students Trained'}]}
        imgs={[IMG.startup, IMG.gallery[2], IMG.infra, IMG.gallery[3]]}
        secs={[{title:'Innovation Cell',text:"ACOP Vita's Innovation Cell encourages students to think beyond textbooks and develop innovative solutions for pharmaceutical and healthcare challenges."},{title:'Startup Support',points:['Seed funding guidance and mentorship','IP registration support','Industry connect programs','Business plan competitions','Incubation space and resources','Partnership with AITRC for tech support']},{title:'Innovation Highlights',points:['Herbal formulation development projects','Novel drug delivery research initiatives','Community health monitoring apps','Affordable diagnostic tools','Rural healthcare outreach projects']}]}
      />

      case 'dplace': case 'bplace': return <InfoPage navigate={navigate}
        title="Training & Placement" crumb="Training & Placement" bg={IMG.infra}
        stats={[{v:'100%',l:'Placement Support'},{v:'50+',l:'Recruiting Companies'},{v:'₹3-8L',l:'Avg. Package'},{v:'5+',l:'MNC Partners'}]}
        imgs={[IMG.gallery[0], IMG.gallery[1], IMG.gallery[2], IMG.infra]}
        secs={[{title:'Training & Placement Cell',text:'The T&P Cell at ACOP Vita works proactively to connect students with top pharmaceutical companies across India, organizing campus drives and pre-placement training.'},{title:'Key Recruiters',points:['Cipla Ltd.','Zydus Cadila','TSC (The Synapse Consultants)','Cognizant','Midlab Pharmaceuticals','Sun Pharmaceutical Industries','Abbott India','Lupin Pharmaceuticals','Wockhardt Ltd.','Alkem Laboratories']},{title:'Placement Training',points:['Resume building and interview workshops','Aptitude test preparation','Group discussion practice','Personality development programs','Mock interviews with industry experts']}]}
      />

      case 'dalum': case 'balum': return <InfoPage navigate={navigate}
        title="Alumni – APSAA" crumb="Alumni" bg={IMG.alumni}
        stats={[{v:'1000+',l:'Alumni Members'},{v:'10+',l:'Batches'},{v:'50+',l:'Companies'},{v:'5+',l:'Countries'}]}
        imgs={[IMG.donor, IMG.alumni, IMG.gallery[4], IMG.gallery[5]]}
        secs={[{title:'About APSAA',text:'Adarsh Pharmacy Students Alumni Association (APSAA) aims to foster interactions and reinforce the bonds between alumni and the Institute through activities, programs and services to mutually beneficial relationships.'},{title:'Notable Alumni',points:['Miss. Priyanka Manohar Sawant – 2nd Batch (2015)','Mr. Suraj Sudhir Dakare – Pharmaceutical industry professional','Alumni placed in Cipla, Zydus Cadila, Sun Pharma','Alumni pursuing M. Pharm, MBA, Ph.D.','Alumni in hospital pharmacy departments across Maharashtra']},{title:'Alumni Benefits',points:['Lifetime membership of APSAA','Access to alumni network and events','Career guidance for current students','Invitation to annual alumni meet','Opportunity to return as guest lecturer']}]}
      />

      case 'gov': return <InfoPage navigate={navigate}
        title="Governance – Committee" crumb="Governance" bg={IMG.gallery[3]}
        imgs={IMG.gallery.slice(0,4)}
        secs={[{title:'Key Committees',points:['Anti-Ragging Committee – Dr. N.S. Mahajan (Principal)','Internal Complaint Committee','IQAC Committee','Grievance Redressal Committee','Library Committee','Student Council','Cultural Committee','Sports Committee']},{title:'Institutional Bodies',points:['Board of Governors','Academic Council','Finance Committee','Building & Works Committee','Examination Committee']},{title:'Regulatory Approvals',points:['AICTE – All India Council for Technical Education','PCI – Pharmacy Council of India','Government of Maharashtra','DTE Maharashtra (Code: PH6820)','Shivaji University, Kolhapur (Affiliated)']}]}
      />

      case 'approv': return <InfoPage navigate={navigate}
        title="Approvals & Affiliations" crumb="Governance" bg={IMG.gallery[3]}
        imgs={IMG.accred.slice(0,4)}
        secs={[{title:'Regulatory Approvals',points:['AICTE – All India Council for Technical Education','PCI – Pharmacy Council of India','Government of Maharashtra','DTE Maharashtra – Code: PH6820']},{title:'Academic Affiliation',points:['Shivaji University, Kolhapur – Affiliated University','Semester-based assessment pattern','University-conducted semester examinations','Registered research centre (M. Pharm)']},{title:'Quality Accreditation',points:['NAAC – National Assessment & Accreditation Council','IQAC established for internal quality assurance','Annual Quality Assurance Reports (AQAR) submitted']}]}
      />

      case 'recruit': return <InfoPage navigate={navigate}
        title="Recruitment" crumb="Governance" bg={IMG.gallery[4]}
        imgs={[IMG.gallery[0], IMG.gallery[1], IMG.infra, IMG.gallery[5]]}
        secs={[{title:'Current Openings',points:['Assistant Professor – Pharmaceutics','Assistant Professor – Pharmaceutical Chemistry','Assistant Professor – Pharmacology','Assistant Professor – Pharmacognosy','Lab Technician – Pharmaceutical laboratories','Administrative Staff','Training & Placement Officer']},{title:'Eligibility',points:['M. Pharm for teaching positions','Ph.D. preferred / NET/SET qualified','Good communication skills required','Industry experience preferred']},{title:'How to Apply',text:'Send your detailed CV to support@acopvita.edu.in or contact +91 7755900899. Walk-in interviews may be scheduled. A demo lecture may be required for teaching positions.'}]}
      />

      case 'dcon': return <ContactPage navigate={navigate} title="Contact – D. Pharmacy" course="D. Pharmacy" />
      case 'bcon': return <ContactPage navigate={navigate} title="Contact – B. & M. Pharmacy" course="B. & M. Pharmacy" />
      case 'iqac':    return <IQACPage navigate={navigate} />
      case 'news':    return <NewsPage navigate={navigate} />
      case 'gallery': return <GalleryPage navigate={navigate} />
      default:        return <HomePage navigate={navigate} />
    }
  }

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>
      <Topbar />
      <Navbar navigate={navigate} currentPage={page} scrolled={scrolled} />
      <div key={page} style={{ animation: 'acopFade .35s ease', minHeight: '60vh' }}>
        {renderPage()}
      </div>
      <Footer navigate={navigate} />
    </div>
  )
}
