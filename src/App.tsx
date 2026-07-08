import { useEffect, useRef, useState } from 'react'
import {
  profile,
  heroSummary,
  specializations,
  details,
  family,
  experiences,
  skillGroups,
  journey,
  values,
  galleryImages,
} from './data'

/* ---------- Scroll-reveal: adds `.in` when elements enter the viewport ---------- */
function useScrollReveal() {
  useEffect(() => {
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
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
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

/* ---------- Nav shadow on scroll ---------- */
function useNavScrolled() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return scrolled
}

function Nav({ theme, toggle }: { theme: 'light' | 'dark'; toggle: () => void }) {
  const scrolled = useNavScrolled()
  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a href="#home" className="nav-brand">
        <span className="nav-monogram">{profile.monogram}</span>
        <span>{profile.name}</span>
      </a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#details">Profile</a>
        <a href="#family">Family</a>
        <a href="#experience">Career</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="nav-actions">
        <button className="theme-toggle" onClick={toggle} aria-label="Toggle theme" title="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <a href="#contact" className="btn btn-primary">
          <span>✉</span> Contact
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="hero-grid-lines" />
      </div>
      <div className="wrap">
        <div className="hero-inner">
          <div className="hero-text">
            <span className="hero-tag reveal">
              <span className="dot" /> {profile.availabilityNote}
            </span>
            <h1 className="reveal d1">
              {profile.firstName}
              <br />
              <span className="accent">{profile.lastName}</span>
            </h1>
            <div className="hero-role reveal d2">
              Cyber Security Analyst <span className="pipe">/</span> Security Operations (SOC)
            </div>
            <p className="hero-tagline reveal d2">{profile.tagline}</p>
            <div className="hero-cta reveal d3">
              <a href="#contact" className="btn btn-primary">
                <span>✉</span> Contact Me
              </a>
              <a href="#experience" className="btn btn-ghost">
                <span>◆</span> View Career
              </a>
            </div>
          </div>
          <div className="hero-portrait reveal d2">
            <div className="portrait-frame">
              <img src={profile.heroImage} alt={profile.name} />
              <div className="portrait-badge">
                <span className="ico">★</span> {profile.role}
              </div>
            </div>
          </div>
        </div>

        <div className="summary-card reveal d3">
          {heroSummary.map((s) => (
            <div className="item" key={s.l}>
              <span className="k">{s.k}</span>
              <span className="l">{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">About Me</span>
          <h2 className="section-title">A journey of values, discipline &amp; vigilance</h2>
        </div>
        <div className="about-grid">
          <div className="about-body reveal d1">
            <p className="lead">
              I come from a humble agricultural family in Andhra Pradesh, and transformed my passion
              for technology into a meaningful career in cyber security and security operations.
            </p>
            <p>
              Today I work as a <b>Cyber Security Operations Analyst at Wipro Limited, Bengaluru</b>,
              on the Amzen Technologies account — monitoring, analyzing, and responding to threats in
              real time using modern SIEM and endpoint detection tools.
            </p>
            <p>
              I believe that security, grounded in discipline and honesty, protects not just systems
              but the people who depend on them — the same sense of responsibility I learned growing
              up in a farming household.
            </p>
            <div className="about-quote reveal d2">
              Despite coming from a traditional rural farming background, I pursued computer
              applications with dedication and built my professional career defending enterprise
              systems as a security operations analyst.
            </div>
          </div>
          <div className="about-spec glass reveal d2">
            <h4>Areas of Specialization</h4>
            <div className="spec-tags">
              {specializations.map((s) => (
                <span className="spec-tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Details() {
  return (
    <section id="details">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Personal Profile</span>
          <h2 className="section-title">Profile at a glance</h2>
          <p className="section-lead">
            Essential details presented with clarity and respect for a thoughtful introduction.
          </p>
        </div>
        <div className="detail-grid">
          {details.map((d, i) => (
            <div className={`detail-card glass reveal${i % 3 === 1 ? ' d1' : i % 3 === 2 ? ' d2' : ''}`} key={d.label}>
              <div className="ico">{d.ico}</div>
              <div className="label">{d.label}</div>
              {d.valueLines ? (
                <div className="value sm">
                  {d.valueLines.map((l, j) => (
                    <span key={j}>
                      {l}
                      {j < d.valueLines!.length - 1 && <br />}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="value">{d.value}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Family() {
  return (
    <section id="family">
      <div className="wrap">
        <div className="section-head reveal" style={{ maxWidth: 'none', textAlign: 'center' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Family Background
          </span>
          <h2 className="section-title">A respected family, rooted in values</h2>
        </div>
        <p className="family-statement reveal d1">
          I belong to a respected agricultural family rooted in simplicity, strong cultural values,
          mutual respect, and education.
        </p>
        <div className="family-grid">
          {family.map((m, i) => (
            <div className={`fam-card glass reveal${i % 2 === 1 ? ' d1' : ''}`} key={m.rel}>
              <div className="fam-head">
                <div className={`fam-avatar${m.alt ? ' alt' : ''}`}>
                  {m.name.charAt(0)}
                </div>
                <div>
                  <div className="fam-rel">{m.rel}</div>
                  <div className="fam-name">
                    {m.name}{' '}
                    {m.note && (
                      <span style={{ fontSize: '.7em', color: 'var(--muted)', fontStyle: 'italic' }}>
                        {m.note}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="fam-meta">
                {m.rows.map((r) => (
                  <div className="row" key={r.k}>
                    <b>{r.k}</b>
                    <span>{r.tel ? <a href={`tel:${r.tel}`}>{r.v}</a> : r.v}</span>
                  </div>
                ))}
              </div>
              {m.children && (
                <div className="fam-children">
                  <div className="ck">Children</div>
                  <div className="chip-row">
                    {m.children.map((c) => (
                      <span className="chip" key={c}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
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
        <div className="section-head reveal">
          <span className="eyebrow">Education</span>
          <h2 className="section-title">Academic foundation</h2>
        </div>
        <div className="timeline">
          <div className="tl-item reveal">
            <div className="tl-dot" />
            <div className="tl-card glass">
              <div className="tl-year">Bachelor of Computer Applications</div>
              <h4>BCA — Computer Applications</h4>
              <div className="sub">Sri Venkateswara University, Tirupati · 2022</div>
              <p>
                Built a strong computing foundation through technical learning, discipline, and a
                structured problem-solving approach — the launchpad for a career in cyber security.
              </p>
            </div>
          </div>
          <div className="tl-item reveal d1">
            <div className="tl-dot" />
            <div className="tl-card glass">
              <div className="tl-year">Highlights</div>
              <h4>Discipline &amp; Career Foundation</h4>
              <p>
                Analytical thinking, perseverance, and a curiosity for how systems can be protected
                shaped a lasting commitment to continuous learning in security.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Professional Experience</span>
          <h2 className="section-title">Where technology meets defense</h2>
        </div>
        <div className="exp-stack">
          {experiences.map((exp, i) => (
            <div className={`exp-card glass reveal${i === 1 ? ' d1' : ''}`} key={exp.role + exp.period}>
              <div className={`exp-logo${exp.alt ? ' alt' : ''}`}>{exp.logo}</div>
              <div>
                <div className="exp-top">
                  <div>
                    <div className="exp-role">
                      {exp.role}
                      {exp.current && <span className="exp-current">Current</span>}
                    </div>
                    <div className="exp-co">{exp.company}</div>
                    <div className="exp-loc">{exp.location}</div>
                  </div>
                  <div className="exp-period">🗓 {exp.period}</div>
                </div>
                <ul className="exp-list">
                  {exp.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Technical Skills</span>
          <h2 className="section-title">Tools &amp; technologies</h2>
          <p className="section-lead">
            A security-operations stack spanning SIEM, endpoint detection, incident response, and
            automation.
          </p>
        </div>
        {skillGroups.map((group) => (
          <div className="skills-block reveal" key={group.label}>
            <div className="skills-label">{group.label}</div>
            <div className="skills-grid">
              {group.items.map((s) => (
                <div className="skill" key={s.sn}>
                  <span className="si">{s.si}</span>
                  <span className="sn">{s.sn}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Life Journey</span>
          <h2 className="section-title">From the fields to the frontline of security</h2>
        </div>
        <div className="timeline">
          {journey.map((j, i) => (
            <div className={`tl-item reveal${i % 2 === 1 ? ' d1' : ''}`} key={j.title}>
              <div className="tl-dot" />
              <div className="tl-card glass">
                <div className="tl-year">{j.year}</div>
                <h4>{j.title}</h4>
                <p>{j.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="gallery">
      <div className="wrap">
        <div className="section-head reveal" style={{ textAlign: 'center', maxWidth: 'none' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Gallery
          </span>
          <h2 className="section-title">Moments &amp; portraits</h2>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((g, i) => (
            <div className={`gal reveal${i % 2 === 1 ? ' d1' : ''}`} key={i}>
              <img src={g.src} alt={g.cap} loading="lazy" />
              <div className="gal-cap">{g.cap}</div>
            </div>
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
        <div className="section-head reveal" style={{ textAlign: 'center', maxWidth: 'none' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Personal Values
          </span>
          <h2 className="section-title">What I stand for</h2>
        </div>
        <div className="values-grid">
          {values.map((v, i) => (
            <div className={`value-card glass reveal${['', ' d1', ' d2', ' d3'][i % 4]}`} key={v.h}>
              <div className="vi">{v.vi}</div>
              <h4>{v.h}</h4>
              <p>{v.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="section-head reveal" style={{ textAlign: 'center', maxWidth: 'none' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Get in Touch
          </span>
          <h2 className="section-title">Contact details</h2>
          <p className="section-lead" style={{ margin: '10px auto 0' }}>
            For a respectful introduction or to know more, please reach out.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-card glass reveal">
            <h4>Personal Contact</h4>
            <div className="contact-row">
              <div className="ci">📱</div>
              <div>
                <div className="cl">Personal Mobile</div>
                <a className="cv" href={`tel:${profile.mobile}`}>
                  {profile.mobile}
                </a>
              </div>
            </div>
            <div className="contact-row">
              <div className="ci">📍</div>
              <div>
                <div className="cl">Current Location</div>
                <div className="cv">{profile.location}</div>
              </div>
            </div>
            <div className="contact-row">
              <div className="ci">🏡</div>
              <div>
                <div className="cl">Native Address</div>
                <div className="cv" style={{ fontWeight: 500 }}>
                  {profile.nativeAddress}
                </div>
              </div>
            </div>
          </div>
          <div className="contact-card glass reveal d1">
            <h4>Professional</h4>
            <div className="contact-row">
              <div className="ci">🏢</div>
              <div>
                <div className="cl">Company &amp; Client</div>
                <div className="cv">
                  {profile.company} · Client: {profile.client}
                </div>
              </div>
            </div>
            <div className="contact-row">
              <div className="ci">🗺️</div>
              <div>
                <div className="cl">Company Address</div>
                <div className="cv" style={{ fontWeight: 500 }}>
                  {profile.companyAddress}
                </div>
              </div>
            </div>
            <div className="contact-row">
              <div className="ci">✉️</div>
              <div>
                <div className="cl">Role</div>
                <div className="cv" style={{ fontWeight: 500 }}>
                  {profile.role}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const year = useRef(2026).current
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="fmono">{profile.monogram}</div>
        <h3>{profile.name}</h3>
        <p>Rooted in values, driven by vigilance.</p>
        <div className="socials">
          <a href="#" title="LinkedIn" aria-label="LinkedIn">
            in
          </a>
          <a href={`tel:${profile.mobile}`} title="Call" aria-label="Call">
            📞
          </a>
          <a href="mailto:" title="Email" aria-label="Email">
            ✉
          </a>
        </div>
        <div className="copy">© {year} {profile.name} · Profile crafted with care.</div>
      </div>
    </footer>
  )
}

export default function App() {
  const { theme, toggle } = useTheme()
  useScrollReveal()
  return (
    <>
      <Nav theme={theme} toggle={toggle} />
      <Hero />
      <About />
      <Details />
      <Family />
      <Education />
      <ExperienceSection />
      <Skills />
      <Journey />
      <Gallery />
      <Values />
      <Contact />
      <Footer />
    </>
  )
}
