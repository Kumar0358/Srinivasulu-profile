import pic1 from './assets/pic1.jpeg'
import pic2 from './assets/pic2.jpeg'
import pic3 from './assets/pic3.jpeg'
import pic4 from './assets/pic4.jpeg'
import pic5 from './assets/pic5.jpeg'

export const profile = {
  name: 'Srinivas Peddakonda',
  firstName: 'Srinivas',
  lastName: 'Peddakonda',
  monogram: 'SP',
  role: 'Cyber Security Operations Analyst',
  roleShort: 'Cyber Security Analyst',
  tagline: 'Rooted in values, driven by vigilance — defending systems, data, and trust.',
  location: 'Bengaluru, Karnataka',
  availabilityNote: 'Working · Bengaluru, India',
  heroImage: pic2,
  mobile: '6305590051',
  ctc: '₹8.7 LPA',
  dob: '16 March 2000',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    university: 'Sri Venkateswara University, Tirupati',
    year: '2022',
  },
  languages: ['Telugu', 'English'],
  nativeAddress:
    'Vengalapalli Village, Kondamarri Post, Chowdepalli Mandal, Chittoor District, Andhra Pradesh — 517257',
  nativeAddressLines: [
    'Vengalapalli Village, Kondamarri Post,',
    'Chowdepalli Mandal, Chittoor District,',
    'Andhra Pradesh — 517257',
  ],
  company: 'Wipro Limited',
  client: 'Amzen Technologies Pvt Ltd, Hyderabad',
  companyAddress:
    'Wipro Limited, SJP2-S3 Podium Floor, New ODC A Wing – IMG Campus, Sarjapur - Doddakannelli, Bengaluru, Karnataka 560035',
}

export const heroSummary = [
  { k: 'BCA', l: 'Sri Venkateswara Univ.' },
  { k: '~8.7 LPA', l: 'Annual CTC' },
  { k: 'SOC', l: 'Security Operations' },
  { k: '2', l: 'Telugu · English' },
]

export const specializations = [
  'Security Operations',
  'Incident Response',
  'SIEM Monitoring',
  'Phishing Analysis',
  'Malware Analysis',
  'Log Analysis',
  'Threat Detection',
  'Endpoint Security',
]

export type Detail = { ico: string; label: string; value?: string; valueLines?: string[] }

export const details: Detail[] = [
  { ico: '👤', label: 'Full Name', value: 'Srinivas Peddakonda' },
  { ico: '💼', label: 'Profession', value: 'Cyber Security Operations Analyst' },
  { ico: '📍', label: 'Current Location', value: 'Bengaluru, Karnataka' },
  { ico: '🎂', label: 'Date of Birth', value: '16 March 2000' },
  { ico: '🎓', label: 'Education', value: 'Bachelor of Computer Applications (BCA)' },
  { ico: '🏛️', label: 'University', value: 'Sri Venkateswara University, Tirupati' },
  { ico: '💰', label: 'Annual CTC', value: 'Approx. ₹8.7 LPA' },
  { ico: '🗣️', label: 'Languages Known', value: 'Telugu, English' },
  {
    ico: '🏡',
    label: 'Native Place',
    valueLines: [
      'Vengalapalli Village, Kondamarri Post,',
      'Chowdepalli Mandal, Chittoor District,',
      'Andhra Pradesh — 517257',
    ],
  },
]

export type FamilyMember = {
  rel: string
  name: string
  note?: string
  alt?: boolean
  rows: { k: string; v: string; tel?: string }[]
  children?: string[]
}

export const family: FamilyMember[] = [
  {
    rel: 'Grandmother',
    name: 'Peddakonda Reddemma',
    alt: true,
    rows: [{ k: 'Blessings', v: 'The elder who binds the family.' }],
  },
  {
    rel: 'Father',
    name: 'Peddakonda Krishnappa',
    note: '(Late)',
    alt: true,
    rows: [{ k: 'Remembered', v: 'With love and gratitude.' }],
  },
  {
    rel: 'Mother',
    name: 'Peddakonda Lakshmamma',
    rows: [{ k: 'Mobile', v: '7997294757', tel: '7997294757' }],
  },
  {
    rel: 'Sister',
    name: 'Meena',
    rows: [
      { k: 'Mobile', v: '9741241229', tel: '9741241229' },
      { k: 'Spouse', v: 'Anjineyulu' },
      { k: 'Profession', v: 'Junior Assistant, Govt Hospital Madanapalle' },
    ],
    children: ['Sanvika'],
  },
  {
    rel: 'Babai (Paternal Uncle)',
    name: 'Venkata Ramana Peddakonda',
    note: '(Late)',
    alt: true,
    rows: [{ k: 'Wife', v: 'Manjula' }],
    children: ['Pradeep', 'Ajay'],
  },
  {
    rel: 'Babai (Paternal Uncle)',
    name: 'Subramanyam Peddakonda',
    rows: [
      { k: 'Mobile', v: '9177504260', tel: '9177504260' },
      { k: 'Wife', v: 'Chandrakala' },
    ],
    children: ['Tohith Sai', 'Thanu Sree'],
  },
  {
    rel: 'Babai (Paternal Uncle)',
    name: 'Suresh Peddakonda',
    rows: [{ k: 'Wife', v: 'Bavitha' }],
    children: ['Lekha Sree', 'Jeevanth'],
  },
]

export type Experience = {
  logo: string
  alt?: boolean
  role: string
  company: string
  period: string
  current?: boolean
  location: string
  points: string[]
}

export const experiences: Experience[] = [
  {
    logo: 'W',
    role: 'Cyber Security Operations Analyst',
    company: 'Wipro Limited · Client: Amzen Technologies Pvt Ltd, Hyderabad',
    period: '23 June 2026 — Present',
    current: true,
    location: '📍 Wipro Bengaluru, Karnataka',
    points: [
      'Operate as a SOC analyst delivering real-time security monitoring, triage, and incident detection for the client environment.',
      'Utilize SIEM platforms — Azure Sentinel, IBM QRadar and Dnif — to correlate events and surface actionable threats.',
      'Lead incident response, log analysis, phishing analysis, and malware analysis across day-to-day security operations.',
      'Manage detection, response, and case workflows through Microsoft Defender (EDR) and ServiceNow ticketing.',
    ],
  },
  {
    logo: 'W',
    alt: true,
    role: 'Cyber Security Analyst',
    company: 'Wipro Limited',
    period: '31 May 2023 — 28 May 2026',
    location: '📍 Bengaluru, Karnataka',
    points: [
      'Monitored, analyzed, and responded to security events and alerts using enterprise SIEM tooling.',
      'Proficient in security solutions — SIEMs, web proxies, anti-virus, firewalls, VPN, multi-factor authentication, encryption, and IPS/IDS.',
      'Investigated phishing and malware incidents and documented response actions for continuous improvement.',
      'Built a strong foundation in security operations, log analysis, and incident handling.',
    ],
  },
]

export type SkillGroup = { label: string; items: { si: string; sn: string }[] }

export const skillGroups: SkillGroup[] = [
  {
    label: 'Security Operations',
    items: [
      { si: 'IR', sn: 'Incident Response' },
      { si: '📊', sn: 'Log Analysis' },
      { si: '🎣', sn: 'Phishing Analysis' },
      { si: '🦠', sn: 'Malware Analysis' },
    ],
  },
  {
    label: 'SIEM Tools',
    items: [
      { si: 'Az', sn: 'Azure Sentinel' },
      { si: 'QR', sn: 'IBM QRadar' },
      { si: 'Dn', sn: 'Dnif' },
    ],
  },
  {
    label: 'Platforms & Tooling',
    items: [
      { si: 'SN', sn: 'ServiceNow' },
      { si: '🛡️', sn: 'Microsoft Defender' },
      { si: 'Py', sn: 'Python' },
    ],
  },
  {
    label: 'Operating Systems',
    items: [
      { si: '⊞', sn: 'Windows' },
      { si: '🐧', sn: 'Linux' },
    ],
  },
]

export const journey = [
  {
    year: 'Roots',
    title: 'Agricultural family beginnings',
    text: 'Grew up in Vengalapalli village within a hardworking farming family, learning simplicity, honesty, and perseverance.',
  },
  {
    year: 'Foundation',
    title: 'School education',
    text: 'Built early discipline and curiosity, developing a strong interest in computers and technology.',
  },
  {
    year: 'Graduation',
    title: 'BCA — Sri Venkateswara University, Tirupati (2022)',
    text: 'Earned a Bachelor of Computer Applications, building a solid computing and problem-solving foundation.',
  },
  {
    year: 'Career',
    title: 'Joined Wipro as Cyber Security Analyst (2023)',
    text: 'Began defending enterprise systems — monitoring, analysis, and incident response in a live SOC.',
  },
  {
    year: 'Specialization',
    title: 'Security Operations & SIEM',
    text: 'Specialized in SIEM monitoring, phishing and malware analysis, and endpoint detection & response.',
  },
  {
    year: 'Today',
    title: 'Security Operations Analyst — Wipro Bengaluru',
    text: 'Now serving as a SOC Operations Analyst on the Amzen Technologies account, continuing to grow.',
  },
]

export const values = [
  { vi: '🎯', h: 'Discipline', p: 'Consistency and focus in everything I pursue.' },
  { vi: '👁️', h: 'Vigilance', p: 'Staying alert to protect systems and people.' },
  { vi: '🛡️', h: 'Integrity', p: 'Doing the right thing, especially in security.' },
  { vi: '👨‍👩‍👧‍👦', h: 'Family Values', p: 'Honoring relationships, elders, and traditions.' },
  { vi: '💪', h: 'Hard Work', p: 'Earning success through honest effort.' },
  { vi: '📚', h: 'Continuous Learning', p: 'Always growing and embracing new skills.' },
  { vi: '🤝', h: 'Responsibility', p: 'Owning my commitments fully and reliably.' },
  { vi: '🌿', h: 'Simplicity', p: 'Living grounded, with clarity and calm.' },
]

export const galleryImages = [
  { src: pic1, cap: 'Portrait' },
  { src: pic4, cap: 'By the sea' },
  { src: pic3, cap: 'Portrait' },
  { src: pic5, cap: 'Getaway' },
]
