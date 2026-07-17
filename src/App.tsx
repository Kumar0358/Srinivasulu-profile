import { useEffect, useState } from 'react'
import { Icon, BlockRule } from './icons'
import {
  profile,
  heroSummary,
  specializations,
  details,
  generations,
  experiences,
  skillGroups,
  journey,
  values,
  galleryImages,
} from './data'

/* ---------- Scroll-reveal: adds `.in` when elements enter the viewport ---------- */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ---------- Theme toggle (persisted) ---------- */
function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('sp-theme')
    return saved === 'dark' ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('sp-theme', theme)
  }, [theme])
  return { theme, toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) }
}

/* ---------- Nav state: shadow on scroll + current section ---------- */
const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'details', label: 'Profile' },
  { id: 'family', label: 'Family' },
  { id: 'experience', label: 'Career' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

function useNav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const mid = window.scrollY + window.innerHeight * 0.35
      let current = ''
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.offsetTop <= mid) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return { scrolled, active }
}

function Nav({ theme, toggle }: { theme: 'light' | 'dark'; toggle: () => void }) {
  const { scrolled, active } = useNav()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <a href="#home" className="nav-brand" onClick={() => setMenuOpen(false)}>
        <span className="nav-monogram">{profile.monogram}</span>
        <span className="nav-name">{profile.name}</span>
      </a>
      <div className="nav-links" id="nav-menu">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={active === s.id ? 'is-active' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {s.label}
          </a>
        ))}
      </div>
      <div className="nav-actions">
        <button
          className="icon-btn"
          onClick={toggle}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
        </button>
        <a href="#contact" className="btn btn-primary nav-contact" onClick={() => setMenuOpen(false)}>
          <Icon name="mail" size={16} /> Contact
        </a>
        <button
          className="icon-btn nav-toggle"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={18} />
        </button>
      </div>
    </nav>
  )
}

function SectionHead({
  eyebrow,
  title,
  lead,
  center,
}: {
  eyebrow: string
  title: string
  lead?: string
  center?: boolean
}) {
  return (
    <div className={`section-head reveal${center ? ' center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  )
}

function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-cloth" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-inner">
          <div className="hero-text">
            <span className="hero-post reveal">
              <span className="pulse" aria-hidden="true" />
              {profile.post}
            </span>
            <h1 className="reveal d1">
              <span className="h1-first">{profile.firstName}</span>
              <span className="h1-last">{profile.lastName}</span>
            </h1>
            <p className="hero-role reveal d2">
              Cyber Security Operations Analyst
              <span className="sep" aria-hidden="true" />
              Wipro, Bengaluru
            </p>
            <p className="hero-tagline reveal d2">{profile.tagline}</p>
            <div className="hero-cta reveal d3">
              <a href="#contact" className="btn btn-primary">
                <Icon name="mail" size={16} /> Contact me
              </a>
              <a href="#experience" className="btn btn-ghost">
                View career <Icon name="arrow" size={16} />
              </a>
            </div>
          </div>
          <div className="hero-portrait reveal d2">
            <div className="portrait-frame">
              <img src={profile.heroImage} alt={profile.name} />
            </div>
            <span className="portrait-tag">{profile.roleShort}</span>
          </div>
        </div>

        <dl className="summary-strip reveal d3">
          {heroSummary.map((s) => (
            <div className="item" key={s.l}>
              <dt className="k">{s.k}</dt>
              <dd className="l">{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  )
}

function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SectionHead
          eyebrow="About"
          title="Rooted in Chittoor, on watch in Bengaluru"
        />
        <div className="about-grid">
          <div className="about-body reveal d1">
            <p className="lead">
              I come from a farming family in Andhra Pradesh, and turned a curiosity about computers
              into a career defending the systems people depend on.
            </p>
            <p>
              Today I work as a <b>Cyber Security Operations Analyst at Wipro Limited, Bengaluru</b>,
              on the Amzen Technologies account — monitoring, analyzing, and responding to threats in
              real time with modern SIEM and endpoint detection tools.
            </p>
            <p>
              Security done with discipline and honesty protects more than systems. It protects the
              people behind them. That is the same responsibility I grew up watching in a farming
              household: tend what is yours to tend, every day, whether or not anyone is looking.
            </p>
            <blockquote className="about-quote reveal d2">
              I came from a traditional rural farming background, pursued computer applications with
              everything I had, and built a professional career defending enterprise systems.
            </blockquote>
          </div>
          <aside className="about-spec panel reveal d2">
            <h3 className="panel-title">Specializations</h3>
            <ul className="spec-tags">
              {specializations.map((s) => (
                <li className="spec-tag" key={s}>
                  {s}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

function Details() {
  return (
    <section id="details">
      <div className="wrap">
        <SectionHead
          eyebrow="Profile"
          title="The essentials, plainly stated"
          lead="Everything a family would want to know, in one place."
        />
        <dl className="register reveal d1">
          {details.map((d) => (
            <div className="reg-row" key={d.label}>
              <dt className="reg-label">
                <Icon name={d.ico} size={17} />
                <span>{d.label}</span>
              </dt>
              <dd className="reg-value">
                {d.valueLines ? d.valueLines.join(' ') : d.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------- Family: the signature. A real three-generation spine. ---------- */
function Family() {
  return (
    <section id="family">
      <div className="wrap">
        <SectionHead
          eyebrow="Family"
          title="A respected agricultural family"
          lead="Rooted in simplicity, cultural values, mutual respect, and education. Three generations, and where I stand among them."
          center
        />
        <div className="tree">
          {generations.map((g) => (
            <div className="gen" key={g.numeral}>
              <div className="gen-head reveal">
                <span className="gen-numeral">{g.numeral}</span>
                <div className="gen-titles">
                  <h3 className="gen-label">{g.label}</h3>
                  <p className="gen-caption">{g.caption}</p>
                </div>
              </div>
              <div className="gen-households">
                {g.households.map((h, i) => (
                  <article
                    className={`house reveal${h.members.some((m) => m.self) ? ' is-self' : ''}${
                      i % 2 === 1 ? ' d1' : ''
                    }`}
                    key={h.members[0].name}
                  >
                    <span className="house-tick" aria-hidden="true" />
                    <div className="house-members">
                      {h.members.map((m) => (
                        <div className="member" key={m.name}>
                          <span className={`member-mark${m.note ? ' is-late' : ''}`} aria-hidden="true">
                            {m.initial}
                          </span>
                          <div className="member-body">
                            <p className="member-name">
                              {m.name}
                              {m.note && <span className="late-tag">{m.note}</span>}
                              {m.self && <span className="self-tag">This is me</span>}
                            </p>
                            <p className="member-rel">{m.rel}</p>
                            {m.meta && (
                              <ul className="member-meta">
                                {m.meta.map((r) => (
                                  <li key={r.k}>
                                    <span className="mk">{r.k}</span>
                                    <span className="mv">
                                      {r.tel ? <a href={`tel:${r.tel}`}>{r.v}</a> : r.v}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    {h.children && (
                      <div className="house-children">
                        <span className="ck">Children</span>
                        <span className="chip-row">
                          {h.children.map((c) => (
                            <span className="chip" key={c}>
                              {c}
                            </span>
                          ))}
                        </span>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section id="experience">
      <div className="wrap">
        <SectionHead eyebrow="Career" title="Three years on the watch floor" />
        <div className="exp-stack">
          {experiences.map((exp, i) => (
            <article className={`exp-card reveal${i === 1 ? ' d1' : ''}`} key={exp.role + exp.period}>
              <div className="exp-side">
                <span className={`exp-logo${exp.alt ? ' alt' : ''}`}>{exp.logo}</span>
                <span className="exp-period">{exp.period}</span>
              </div>
              <div className="exp-body">
                <h3 className="exp-role">
                  {exp.role}
                  {exp.current && <span className="exp-current">Current</span>}
                </h3>
                <p className="exp-co">
                  {exp.company}
                  {exp.client && <span className="exp-client">Client: {exp.client}</span>}
                </p>
                <p className="exp-loc">
                  <Icon name="pin" size={14} /> {exp.location}
                </p>
                <ul className="exp-list">
                  {exp.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <SectionHead eyebrow="Education" title="Academic foundation" />
        <div className="edu-grid">
          <article className="edu-card panel reveal">
            <span className="edu-year">2022</span>
            <h3>Bachelor of Computer Applications</h3>
            <p className="edu-sub">Sri Venkateswara University, Tirupati</p>
            <p>
              Built a computing foundation through technical study, discipline, and a structured way
              of taking problems apart — the launchpad for a career in security.
            </p>
          </article>
          <article className="edu-card panel reveal d1">
            <span className="edu-year">Beyond the degree</span>
            <h3>Discipline and curiosity</h3>
            <p>
              Analytical thinking, perseverance, and a question that kept returning: how do you
              actually protect a system? That question still drives the learning.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead
          eyebrow="Skills"
          title="The stack I work in"
          lead="SIEM, endpoint detection, incident response, and the tooling around them."
        />
        <div className="skills-cols">
          {skillGroups.map((group) => (
            <div className="skills-block reveal" key={group.label}>
              <h3 className="skills-label">{group.label}</h3>
              <ul className="skills-grid">
                {group.items.map((s) => (
                  <li className="skill" key={s.sn}>
                    <span className="si">{s.si}</span>
                    <span className="sn">{s.sn}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey">
      <div className="wrap">
        <SectionHead eyebrow="Journey" title="From the fields to the watch floor" />
        <ol className="timeline">
          {journey.map((j) => (
            <li className="tl-item reveal" key={j.title}>
              <span className="tl-dot" aria-hidden="true" />
              <span className="tl-year">{j.year}</span>
              <div className="tl-card">
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="gallery">
      <div className="wrap">
        <SectionHead eyebrow="Gallery" title="Moments and portraits" center />
        <div className="gallery-grid">
          {galleryImages.map((g, i) => (
            <figure className={`gal reveal${i % 2 === 1 ? ' d1' : ''}`} key={i}>
              <img src={g.src} alt={g.cap} loading="lazy" />
              <figcaption className="gal-cap">{g.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Values() {
  return (
    <section id="values">
      <div className="wrap">
        <SectionHead eyebrow="Values" title="What I stand for" center />
        <ul className="values-grid">
          {values.map((v, i) => (
            <li className={`value-card reveal${['', ' d1', ' d2', ' d3'][i % 4]}`} key={v.h}>
              <span className="vi">
                <Icon name={v.vi} size={19} />
              </span>
              <h3>{v.h}</h3>
              <p>{v.p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <SectionHead
          eyebrow="Contact"
          title="Get in touch"
          lead="For a respectful introduction, or to know more, please reach out."
          center
        />
        <div className="contact-grid">
          <div className="contact-card panel reveal">
            <h3 className="panel-title">Personal</h3>
            <a className="contact-row is-link" href={`tel:${profile.mobile}`}>
              <span className="ci">
                <Icon name="phone" size={18} />
              </span>
              <span>
                <span className="cl">Mobile</span>
                <span className="cv mono">{profile.mobile}</span>
              </span>
            </a>
            <div className="contact-row">
              <span className="ci">
                <Icon name="pin" size={18} />
              </span>
              <span>
                <span className="cl">Current location</span>
                <span className="cv">{profile.location}</span>
              </span>
            </div>
            <div className="contact-row">
              <span className="ci">
                <Icon name="home" size={18} />
              </span>
              <span>
                <span className="cl">Native address</span>
                <span className="cv sm">{profile.nativeAddress}</span>
              </span>
            </div>
          </div>
          <div className="contact-card panel reveal d1">
            <h3 className="panel-title">Professional</h3>
            <div className="contact-row">
              <span className="ci">
                <Icon name="shield" size={18} />
              </span>
              <span>
                <span className="cl">Role</span>
                <span className="cv">{profile.role}</span>
              </span>
            </div>
            <div className="contact-row">
              <span className="ci">
                <Icon name="building" size={18} />
              </span>
              <span>
                <span className="cl">Company and client</span>
                <span className="cv">
                  {profile.company} · Client: {profile.client}
                </span>
              </span>
            </div>
            <div className="contact-row">
              <span className="ci">
                <Icon name="pin" size={18} />
              </span>
              <span>
                <span className="cl">Company address</span>
                <span className="cv sm">{profile.companyAddress}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <BlockRule className="footer-rule" />
        <span className="fmono">{profile.monogram}</span>
        <h2>{profile.name}</h2>
        <p className="fmotto">Rooted in values, driven by vigilance.</p>
        <div className="socials">
          <a href={`tel:${profile.mobile}`} aria-label="Call Srinivas">
            <Icon name="phone" size={17} />
          </a>
          <a href="mailto:" aria-label="Email Srinivas">
            <Icon name="mail" size={17} />
          </a>
        </div>
        <p className="copy">© 2026 {profile.name}</p>
      </div>
    </footer>
  )
}

export default function App() {
  const { theme, toggle } = useTheme()
  useScrollReveal()
  return (
    <>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Nav theme={theme} toggle={toggle} />
      <Hero />
      <main>
        <About />
        <Details />
        <Family />
        <ExperienceSection />
        <Education />
        <Skills />
        <Journey />
        <Gallery />
        <Values />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
