import pic1 from './assets/pic1.jpeg'
import pic2 from './assets/pic2.jpeg'
import pic3 from './assets/pic3.jpeg'
import pic4 from './assets/pic4.jpeg'
import pic5 from './assets/pic5.jpeg'
import type { IconName } from './icons'

export const profile = {
  name: 'Srinivas Peddakonda',
  firstName: 'Srinivas',
  lastName: 'Peddakonda',
  monogram: 'SP',
  role: 'Cyber Security Operations Analyst',
  roleShort: 'Cyber Security Analyst',
  tagline:
    'Raised on a farm in Chittoor, on watch over enterprise systems in Bengaluru. The work is the same: tend what you are responsible for, every single day.',
  location: 'Bengaluru, Karnataka',
  post: 'On watch · Bengaluru',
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
  { k: 'BCA', l: 'Sri Venkateswara University' },
  { k: '₹8.7 LPA', l: 'Annual CTC' },
  { k: '3 yrs', l: 'In security operations' },
  { k: 'Te · En', l: 'Telugu, English' },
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

export type Detail = { ico: IconName; label: string; value?: string; valueLines?: string[] }

export const details: Detail[] = [
  { ico: 'user', label: 'Full name', value: 'Srinivas Peddakonda' },
  { ico: 'shield', label: 'Profession', value: 'Cyber Security Operations Analyst' },
  { ico: 'pin', label: 'Current location', value: 'Bengaluru, Karnataka' },
  { ico: 'calendar', label: 'Date of birth', value: '16 March 2000' },
  { ico: 'cap', label: 'Education', value: 'Bachelor of Computer Applications (BCA)' },
  { ico: 'building', label: 'University', value: 'Sri Venkateswara University, Tirupati' },
  { ico: 'rupee', label: 'Annual CTC', value: 'Approx. ₹8.7 LPA' },
  { ico: 'speech', label: 'Languages known', value: 'Telugu, English' },
  {
    ico: 'home',
    label: 'Native place',
    valueLines: [
      'Vengalapalli Village, Kondamarri Post,',
      'Chowdepalli Mandal, Chittoor District,',
      'Andhra Pradesh — 517257',
    ],
  },
]

/* ---------- Family, as it actually is: three generations ---------- */

export type Person = {
  name: string
  /** Given-name initial. Set explicitly — these names put the surname first or last. */
  initial: string
  rel: string
  note?: string
  self?: boolean
  tel?: string
  meta?: { k: string; v: string; tel?: string }[]
}

export type Household = {
  /** Head of the household and their spouse, when both are named. */
  members: Person[]
  children?: string[]
}

export type Generation = {
  numeral: string
  label: string
  caption: string
  households: Household[]
}

export const generations: Generation[] = [
  {
    numeral: 'I',
    label: 'Elder',
    caption: 'The generation the family still gathers around.',
    households: [
      {
        members: [
          {
            name: 'Peddakonda Reddemma',
            initial: 'R',
            rel: 'Grandmother',
            meta: [{ k: 'Role', v: 'The elder who binds the family together' }],
          },
        ],
      },
    ],
  },
  {
    numeral: 'II',
    label: 'Parents and paternal uncles',
    caption: 'Four households, raised on the same land.',
    households: [
      {
        members: [
          {
            name: 'Peddakonda Krishnappa',
            initial: 'K',
            rel: 'Father',
            note: 'Late',
            meta: [{ k: 'Remembered', v: 'With love and gratitude' }],
          },
          {
            name: 'Peddakonda Lakshmamma',
            initial: 'L',
            rel: 'Mother',
            tel: '7997294757',
            meta: [{ k: 'Mobile', v: '7997294757', tel: '7997294757' }],
          },
        ],
        children: ['Srinivas', 'Meena'],
      },
      {
        members: [
          {
            name: 'Venkata Ramana Peddakonda',
            initial: 'V',
            rel: 'Babai · Paternal uncle',
            note: 'Late',
          },
          { name: 'Manjula', initial: 'M', rel: 'Pinni · Aunt' },
        ],
        children: ['Pradeep', 'Ajay'],
      },
      {
        members: [
          {
            name: 'Subramanyam Peddakonda',
            initial: 'S',
            rel: 'Babai · Paternal uncle',
            tel: '9177504260',
            meta: [{ k: 'Mobile', v: '9177504260', tel: '9177504260' }],
          },
          { name: 'Chandrakala', initial: 'C', rel: 'Pinni · Aunt' },
        ],
        children: ['Tohith Sai', 'Thanu Sree'],
      },
      {
        members: [
          { name: 'Suresh Peddakonda', initial: 'S', rel: 'Babai · Paternal uncle' },
          { name: 'Bavitha', initial: 'B', rel: 'Pinni · Aunt' },
        ],
        children: ['Lekha Sree', 'Jeevanth'],
      },
    ],
  },
  {
    numeral: 'III',
    label: 'This generation',
    caption: 'My sister and me. Our cousins are listed with their own households above.',
    households: [
      {
        members: [
          {
            name: 'Srinivas Peddakonda',
            initial: 'S',
            rel: 'Son of Krishnappa and Lakshmamma',
            self: true,
            meta: [{ k: 'Now', v: 'Cyber Security Operations Analyst, Bengaluru' }],
          },
        ],
      },
      {
        members: [
          {
            name: 'Meena',
            initial: 'M',
            rel: 'Sister',
            tel: '9741241229',
            meta: [
              { k: 'Mobile', v: '9741241229', tel: '9741241229' },
              { k: 'Husband', v: 'Anjineyulu' },
              { k: 'Work', v: 'Junior Assistant, Government Hospital, Madanapalle' },
            ],
          },
        ],
        children: ['Sanvika'],
      },
    ],
  },
]

export type Experience = {
  logo: string
  alt?: boolean
  role: string
  company: string
  client?: string
  period: string
  current?: boolean
  location: string
  points: string[]
}

export const experiences: Experience[] = [
  {
    logo: 'W',
    role: 'Cyber Security Operations Analyst',
    company: 'Wipro Limited',
    client: 'Amzen Technologies Pvt Ltd, Hyderabad',
    period: 'Jun 2026 — Present',
    current: true,
    location: 'Wipro Bengaluru, Karnataka',
    points: [
      'Run real-time monitoring, triage, and incident detection for the client environment as a SOC analyst.',
      'Correlate events and surface actionable threats across Azure Sentinel, IBM QRadar, and Dnif.',
      'Lead incident response, log analysis, phishing analysis, and malware analysis day to day.',
      'Drive detection, response, and case workflows through Microsoft Defender (EDR) and ServiceNow.',
    ],
  },
  {
    logo: 'W',
    alt: true,
    role: 'Cyber Security Analyst',
    company: 'Wipro Limited',
    period: 'May 2023 — May 2026',
    location: 'Bengaluru, Karnataka',
    points: [
      'Monitored, analyzed, and responded to security events and alerts using enterprise SIEM tooling.',
      'Worked across SIEMs, web proxies, anti-virus, firewalls, VPN, multi-factor authentication, encryption, and IPS/IDS.',
      'Investigated phishing and malware incidents and documented response actions for continuous improvement.',
      'Built the foundation: security operations, log analysis, and incident handling.',
    ],
  },
]

export type SkillGroup = { label: string; items: { si: string; sn: string }[] }

export const skillGroups: SkillGroup[] = [
  {
    label: 'Security operations',
    items: [
      { si: 'IR', sn: 'Incident Response' },
      { si: 'LOG', sn: 'Log Analysis' },
      { si: 'PHI', sn: 'Phishing Analysis' },
      { si: 'MAL', sn: 'Malware Analysis' },
    ],
  },
  {
    label: 'SIEM platforms',
    items: [
      { si: 'AZ', sn: 'Azure Sentinel' },
      { si: 'QR', sn: 'IBM QRadar' },
      { si: 'DN', sn: 'Dnif' },
    ],
  },
  {
    label: 'Platforms and tooling',
    items: [
      { si: 'SN', sn: 'ServiceNow' },
      { si: 'DEF', sn: 'Microsoft Defender' },
      { si: 'PY', sn: 'Python' },
    ],
  },
  {
    label: 'Operating systems',
    items: [
      { si: 'WIN', sn: 'Windows' },
      { si: 'LNX', sn: 'Linux' },
    ],
  },
]

export const journey = [
  {
    year: 'Roots',
    title: 'Vengalapalli village, Chittoor',
    text: 'Born into a farming family. Learned simplicity, honesty, and perseverance from people who worked the land.',
  },
  {
    year: 'School',
    title: 'A pull toward computers',
    text: 'Early discipline, and a curiosity about machines that would not let go.',
  },
  {
    year: '2022',
    title: 'BCA, Sri Venkateswara University',
    text: 'Bachelor of Computer Applications at Tirupati. A solid computing and problem-solving foundation.',
  },
  {
    year: '2023',
    title: 'Joined Wipro as Cyber Security Analyst',
    text: 'Started defending enterprise systems — monitoring, analysis, and incident response in a live SOC.',
  },
  {
    year: 'Focus',
    title: 'SIEM monitoring and endpoint detection',
    text: 'Went deep on SIEM, phishing and malware analysis, and endpoint detection and response.',
  },
  {
    year: 'Today',
    title: 'Security Operations Analyst, Bengaluru',
    text: 'Now on the Amzen Technologies account, on watch and still learning.',
  },
]

export const values: { vi: IconName; h: string; p: string }[] = [
  { vi: 'target', h: 'Discipline', p: 'Consistency and focus in everything I pursue.' },
  { vi: 'eye', h: 'Vigilance', p: 'Staying alert to protect systems and the people behind them.' },
  { vi: 'scales', h: 'Integrity', p: 'Doing the right thing, especially when it is the harder path.' },
  { vi: 'hands', h: 'Family', p: 'Honoring relationships, elders, and traditions.' },
  { vi: 'sprout', h: 'Hard work', p: 'Earning what comes, through honest effort.' },
  { vi: 'book', h: 'Learning', p: 'Always growing, always taking on new skills.' },
  { vi: 'shield', h: 'Responsibility', p: 'Owning my commitments fully and reliably.' },
  { vi: 'leaf', h: 'Simplicity', p: 'Living grounded, with clarity and calm.' },
]

export const galleryImages = [
  { src: pic1, cap: 'Portrait' },
  { src: pic4, cap: 'By the sea' },
  { src: pic3, cap: 'Portrait' },
  { src: pic5, cap: 'A getaway' },
]
