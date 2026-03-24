// CORS proxy so acopvita.edu.in images load cross-origin
const PX = 'https://images.weserv.nl/?url='
export const px = (url) => `${PX}${encodeURIComponent(url.replace(/^https?:\/\//, ''))}`

const B  = 'acopvita.edu.in/assets/images'
const MG = 'manage.acopvita.edu.in/uploads/news_events'

export const IMG = {
  logo:      px(`${B}/logo/acopheader.png`),
  map:       px(`${B}/map.jpg`),
  gallery:   [1,2,3,4,5,6].map(n => px(`${B}/gallery/${n}.jpg`)),
  svcBg:     px(`${B}/services/1.jpg`),
  icons:     [1,2,3].map(n => px(`${B}/services/icons/${n}.png`)),
  infra:     px(`${B}/events/infra.jpg`),
  events:    px(`${B}/events/events.jpg`),
  bestpract: px(`${B}/events/bestpractices.jpg`),
  startup:   px(`${B}/events/startup.jpg`),
  alumni:    px(`${B}/events/alumni.jpg`),
  pg:        px(`${B}/events/pg.jpg`),
  ug:        px(`${B}/events/ug.jpg`),
  donor:     px(`${B}/donor/1.jpg`),
  accred:    [1,2,3,4,5,6,7,8,9,10,11,12].map(n => px(`${B}/img/Picture${n}.png`)),
}

export const NEWS = [
  { uid:169, date:'08 Mar 2026', title:'Celebration of International Womens Day',           img: px(`${MG}/20260313164537_69b3f1d92e6b8.jpg`) },
  { uid:168, date:'07 Mar 2026', title:'International Womens Day Movie Screening',           img: px(`${MG}/20260313162051_69b3ec0bd8a78.jpg`) },
  { uid:145, date:'28 Feb 2026', title:'Halloween Day',                                      img: px(`${MG}/20260310163334_69affa8646f08.jpg`) },
  { uid:163, date:'28 Feb 2026', title:'Takshay National Level Dance Competition',           img: px(`${MG}/20260313151323_69b3dc3b67a19.JPG`) },
  { uid:154, date:'27 Feb 2026', title:'Food Stall and Funny Games Competition',             img: px(`${MG}/20260312164817_69b2a0f93e5a0.jpeg`) },
  { uid:111, date:'18 Sep 2025', title:'Anti Ragging Week Activity Quiz Day Competition',    img: px(`${MG}/20250930112724_68db714424469.jpg`) },
  { uid:113, date:'10 Sep 2025', title:'Legal Awareness Workshop Report',                    img: px(`${MG}/20251009121113_68e75909278bb.jpg`) },
  { uid:94,  date:'15 Aug 2025', title:'Independence Day Celebration',                       img: px(`${MG}/20250822110845_68a802653e91e.jpg`) },
  { uid:110, date:'13 Aug 2025', title:'Anti Ragging Week – Poster Designing Competition',  img: px(`${MG}/20250930111927_68db6f677e047.jpg`) },
  { uid:114, date:'13 Aug 2025', title:'Anti Ragging Week – Slogan Writing Competition',    img: px(`${MG}/20251009122404_68e75c0ce41b3.jpg`) },
]

export const HIGHLIGHTS = [
  { img: px(`${B}/events/infra.jpg`),          title: 'Infrastructure',       desc: 'Quality education and training facilities built with modern standards for students from rural areas.' },
  { img: px(`${B}/events/events.jpg`),          title: 'Events & Activities',  desc: 'Events create opportunities for people to connect, celebrate and experience the diversity of cultures.' },
  { img: px(`${B}/events/bestpractices.jpg`),   title: 'Best Practices',       desc: 'Sets of tasks and procedures that are proven to lead to optimal efficiency and results.' },
  { img: px(`${B}/events/startup.jpg`),         title: 'Startup & Innovation', desc: 'An amalgam of rich administrative, academic, research and industry experience.' },
  { img: px(`${B}/events/alumni.jpg`),          title: 'Alumni',               desc: 'Foster interactions and reinforce bonds between alumni and the Institute through activities and programs.' },
]

export const TESTIMONIALS = [
  { name: 'Miss. Priyanka Manohar Sawant', role: '2nd Batch (2015)', av: 'P', text: 'ACOP plays a major catalyst role in shaping/polishing student to enable a mark in the competitive world. Truly thank the college for shaping up my career.' },
  { name: 'Mr. Suraj Sudhir Dakare',       role: 'Alumni Student',   av: 'S', text: '"Adarsh College of Pharmacy" — if you are really in search of the ocean of pure & exceptional knowledge and want to build yourself perfectly in every way, you won\'t find any better Institution anywhere else.' },
]

export const NAV = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', sub: [
    { label: "About Trust",                  page: 'trust' },
    { label: "About Institute",              page: 'institute' },
    { label: "Founder President's Message", page: 'founder' },
    { label: "President's Message",         page: 'president' },
    { label: "Executive Director's Message",page: 'exdir' },
    { label: "Principal's Message",         page: 'principal' },
    { label: "HOD's Message",               page: 'hod' },
  ]},
  { label: 'Courses', sub: [
    { label: 'D. Pharmacy', page: 'dpharm' },
    { label: 'B. Pharmacy', page: 'bpharm' },
    { label: 'M. Pharmacy', page: 'mpharm' },
  ]},
  { label: 'Students', sub: [
    { label: 'D. Pharmacy',              page: 'dstu' },
    { label: 'B. Pharmacy & M. Pharmacy', page: 'bstu' },
  ]},
  { label: 'Startup & Innovation', sub: [
    { label: 'D. Pharmacy',              page: 'dstart' },
    { label: 'B. Pharmacy & M. Pharmacy', page: 'bstart' },
  ]},
  { label: 'Training & Placement', sub: [
    { label: 'D. Pharmacy',              page: 'dplace' },
    { label: 'B. Pharmacy & M. Pharmacy', page: 'bplace' },
  ]},
  { label: 'Alumni', sub: [
    { label: 'D. Pharmacy',              page: 'dalum' },
    { label: 'B. Pharmacy & M. Pharmacy', page: 'balum' },
  ]},
  { label: 'Governance', sub: [
    { label: 'Committee',  page: 'gov' },
    { label: 'Approvals',  page: 'approv' },
    { label: 'Recruitment',page: 'recruit' },
  ]},
  { label: 'Contact Us', sub: [
    { label: 'D. Pharmacy',              page: 'dcon' },
    { label: 'B. Pharmacy & M. Pharmacy', page: 'bcon' },
  ]},
  { label: 'IQAC',           page: 'iqac' },
  { label: 'News & Events',  page: 'news' },
  { label: 'Gallery',        page: 'gallery' },
]

// Colors
export const C = {
  g:   '#16a34a',
  gd:  '#0f5f2e',
  gdp: '#0a3d1e',
  gp:  '#f0fdf4',
  gs:  '#dcfce7',
  gm:  '#bbf7d0',
  acc: '#4ade80',
  gray50:  '#f9fafb',
  gray100: '#f3f4f6',
  gray200: '#e5e7eb',
  gray400: '#9ca3af',
  gray500: '#6b7280',
  gray600: '#4b5563',
  gray700: '#374151',
  gray900: '#111827',
}
