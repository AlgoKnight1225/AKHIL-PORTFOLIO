import { useEffect, useMemo, useRef, useState } from 'react'
import { FiArrowRight, FiDownload, FiMail, FiMoon, FiPhone, FiSun } from 'react-icons/fi'
import { FaCode, FaCss3, FaJava, FaLinkedin } from 'react-icons/fa6'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const skillGroups = [
  {
    title: 'Languages',
    items: [
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Java', icon: FaJava },
      { name: 'Python', icon: SiPython },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React.js', icon: SiReact },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: FaCss3 },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
    ],
  },
  {
    title: 'Database',
    items: [
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'MySQL', icon: SiMysql },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'VS Code', icon: FaCode },
      { name: 'Postman', icon: SiPostman },
    ],
  },
]

const projects = [
  {
    title: 'E-Commerce Platform',
    url: 'https://legasus-website.vercel.app/',
    description:
      'Authentication, Razorpay payments, admin controls, and responsive product management in a MERN stack build.',
    tags: ['MERN Stack', 'Razorpay', 'Admin Dashboard'],
    points: [
      'Authentication and Authorization',
      'Razorpay Payment Integration',
      'Admin Dashboard',
      'Product and Order Management',
      'Responsive Design',
    ],
  },
  {
    title: 'Eval Meet',
    url: 'https://eval-meet.vercel.app/',
    description:
      'A modern video conferencing application built for secure meetings, collaboration, and smooth real-time interaction.',
    tags: ['WebRTC', 'Chat', 'Screen Sharing'],
    points: [
      'Real-time Video Conferencing Application',
      'Secure Meeting Rooms',
      'Screen Sharing',
      'Chat Functionality',
      'Responsive User Interface',
    ],
  },
]

const experience = [
  {
    role: 'Frontend Developer Virtual Internship',
    org: 'Virtual Internship Experience',
    period: '2025',
    points: [
      'Developed responsive user interfaces using React.js',
      'Built reusable UI components',
      'Improved website performance and user experience',
      'Collaborated on frontend development tasks and debugging',
    ],
  },
]

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [activeSection, setActiveSection] = useState('about')
  const [selectedProjectTag, setSelectedProjectTag] = useState('All')
  const [roleIndex, setRoleIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [statsCount, setStatsCount] = useState({ projects: 0, skills: 0, experience: 0 })
  const shellRef = useRef(null)

  const navItems = useMemo(
    () => [
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'contact', label: 'Contact' },
    ],
    []
  )

  const projectTags = useMemo(
    () => ['All', ...new Set(projects.flatMap((project) => project.tags))],
    []
  )

  const heroRoles = useMemo(
    () => ['Software Engineer', 'MERN Stack Developer', 'Frontend Builder', 'API Integrator'],
    []
  )

  const totalSkills = useMemo(
    () => skillGroups.reduce((count, group) => count + group.items.length, 0),
    []
  )

  const visibleProjects = useMemo(() => {
    if (selectedProjectTag === 'All') {
      return projects
    }

    return projects.filter((project) => project.tags.includes(selectedProjectTag))
  }, [selectedProjectTag])

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('portfolio-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setIsDarkMode(storedTheme ? storedTheme === 'dark' : prefersDark)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light'
    window.localStorage.setItem('portfolio-theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  useEffect(() => {
    const roleInterval = window.setInterval(() => {
      setRoleIndex((currentIndex) => (currentIndex + 1) % heroRoles.length)
    }, 2200)

    return () => window.clearInterval(roleInterval)
  }, [heroRoles.length])

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const nextProgress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0
      setScrollProgress(Math.min(100, Math.max(0, nextProgress)))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const durationMs = 1200
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / durationMs)

      setStatsCount({
        projects: Math.round(projects.length * progress),
        skills: Math.round(totalSkills * progress),
        experience: Math.round(experience.length * progress),
      })

      if (progress < 1) {
        window.requestAnimationFrame(tick)
      }
    }

    const animationFrame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [totalSkills])

  useEffect(() => {
    const sections = ['about', 'skills', 'projects', 'experience', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]

        if (activeEntry?.target?.id) {
          setActiveSection(activeEntry.target.id)
        }
      },
      {
        rootMargin: '-45% 0px -40% 0px',
        threshold: [0.15, 0.3, 0.5],
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!shellRef.current) {
      return undefined
    }

    const media = gsap.matchMedia()
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.reveal-on-scroll', { clearProps: 'all' })
      })

      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.topbar', {
          y: -28,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'power3.out',
        })

        gsap.from(['.hero-copy > *', '.hero-visual'], {
          y: 26,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          delay: 0.08,
        })

        gsap.to('.ambient-one', {
          x: 36,
          y: -18,
          scrollTrigger: {
            trigger: '.page-shell',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          },
        })

        gsap.to('.ambient-two', {
          x: -34,
          y: 28,
          scrollTrigger: {
            trigger: '.page-shell',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          },
        })

        gsap.utils.toArray('.reveal-on-scroll').forEach((element) => {
          const delayMs = Number.parseFloat(
            element.style.getPropertyValue('--reveal-delay').replace('ms', '') || '0'
          )

          gsap.fromTo(
            element,
            { y: 24, autoAlpha: 0, scale: 0.985 },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              duration: 0.76,
              ease: 'power2.out',
              delay: delayMs / 1000,
              scrollTrigger: {
                trigger: element,
                start: 'top 86%',
                once: true,
              },
            }
          )
        })
      })
    }, shellRef)

    return () => {
      context.revert()
      media.revert()
    }
  }, [selectedProjectTag])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) {
      return undefined
    }

    const cards = gsap.utils.toArray('.project-card')
    const listeners = []

    cards.forEach((card) => {
      gsap.set(card, { transformPerspective: 980, transformOrigin: 'center' })

      const rotateX = gsap.quickTo(card, 'rotationX', { duration: 0.36, ease: 'power3.out' })
      const rotateY = gsap.quickTo(card, 'rotationY', { duration: 0.36, ease: 'power3.out' })
      const translateY = gsap.quickTo(card, 'y', { duration: 0.3, ease: 'power3.out' })

      const onMove = (event) => {
        const rect = card.getBoundingClientRect()
        const px = (event.clientX - rect.left) / rect.width
        const py = (event.clientY - rect.top) / rect.height
        rotateY((px - 0.5) * 11)
        rotateX((0.5 - py) * 11)
        translateY(-6)
      }

      const onLeave = () => {
        rotateX(0)
        rotateY(0)
        translateY(0)
      }

      card.addEventListener('mousemove', onMove)
      card.addEventListener('mouseleave', onLeave)
      listeners.push(() => {
        card.removeEventListener('mousemove', onMove)
        card.removeEventListener('mouseleave', onLeave)
      })
    })

    return () => {
      listeners.forEach((cleanup) => cleanup())
    }
  }, [selectedProjectTag, visibleProjects.length])

  const year = useMemo(() => new Date().getFullYear(), [])

  const updateSpotlightPosition = (event) => {
    if (!shellRef.current) {
      return
    }

    const rect = shellRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    shellRef.current.style.setProperty('--pointer-x', `${x}px`)
    shellRef.current.style.setProperty('--pointer-y', `${y}px`)
  }

  const resetSpotlightPosition = () => {
    if (!shellRef.current) {
      return
    }

    shellRef.current.style.setProperty('--pointer-x', '50%')
    shellRef.current.style.setProperty('--pointer-y', '35%')
  }

  return (
    <div
      ref={shellRef}
      className="page-shell"
      onMouseMove={updateSpotlightPosition}
      onMouseLeave={resetSpotlightPosition}
    >
      <div className="scroll-progress" aria-hidden="true" style={{ width: `${scrollProgress}%` }} />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="ambient ambient-three" aria-hidden="true" />

      <header className="topbar glass-card">
        <a className="brand" href="#hero" aria-label="Akhil Singh home">
          <span className="brand-mark">AS</span>
          <span>
            <strong>Akhil Singh</strong>
            <small>Software Engineer</small>
          </span>
        </a>

        <nav className="nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active-link' : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={() => setIsDarkMode((current) => !current)}
          aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDarkMode ? <FiSun /> : <FiMoon />}
        </button>
      </header>

      <main>
        <section id="hero" className="section hero-section">
          <div className="hero-copy reveal">
            <span className="eyebrow">MERN Stack Developer</span>
            <h1>Akhil Singh</h1>
            <h2>
              <span className="role-cycle" key={heroRoles[roleIndex]}>
                {heroRoles[roleIndex]}
              </span>
            </h2>
            <p className="hero-text">
              I build premium, responsive web applications with elegant interfaces,
              secure APIs, and thoughtful motion that helps products feel polished
              and recruiter-ready.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="/Akhil_Singh_Resume.html" download="Akhil_Singh_Resume.html">
                <FiDownload /> Resume Download
              </a>
              <a className="button button-secondary" href="#contact">
                Contact Me <FiArrowRight />
              </a>
            </div>

            <div className="hero-stats reveal" aria-label="Quick portfolio stats">
              <div className="stat-pill">
                <strong>{statsCount.projects}+</strong>
                <span>Projects</span>
              </div>
              <div className="stat-pill">
                <strong>{statsCount.skills}+</strong>
                <span>Skills</span>
              </div>
              <div className="stat-pill">
                <strong>{statsCount.experience}+</strong>
                <span>Experience</span>
              </div>
            </div>
          </div>

          <div className="hero-visual glass-card reveal reveal-delay-1">
            <div className="hero-card-top">
              <div className="status-dot" />
              <span>Available for opportunities</span>
            </div>
            <div className="avatar-core">AS</div>
            <div className="mini-stack">
              <span>MERN Stack</span>
              <span>Modern UI</span>
              <span>Scalable APIs</span>
            </div>
          </div>
        </section>

        <section id="about" className="section reveal-on-scroll">
          <div className="section-heading reveal-on-scroll" style={{ '--reveal-delay': '80ms' }}>
            <span className="eyebrow">About Me</span>
            <h2>Focused on building thoughtful software that lasts.</h2>
          </div>
          <div className="about-grid glass-card reveal-on-scroll" style={{ '--reveal-delay': '140ms' }}>
            <p>
              I am a BCA student passionate about Full Stack and Backend Development.
              I enjoy building scalable web applications and APIs that feel fast,
              stable, and intuitive to use.
            </p>
            <p>
              I learn quickly, solve problems with structure, and care about the
              details that turn a project into something professional enough for
              recruiters and teams to trust.
            </p>
          </div>
        </section>

        <section id="skills" className="section reveal-on-scroll">
          <div className="section-heading reveal-on-scroll" style={{ '--reveal-delay': '80ms' }}>
            <span className="eyebrow">Skills</span>
            <h2>Tools and technologies I work with regularly.</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, groupIndex) => (
              <article
                key={group.title}
                className="glass-card skill-card reveal-on-scroll"
                style={{ '--reveal-delay': `${groupIndex * 90}ms` }}
              >
                <h3>{group.title}</h3>
                <div className="skill-pills">
                  {group.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <span key={item.name} className="skill-pill">
                        <Icon />
                        {item.name}
                      </span>
                    )
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section reveal-on-scroll">
          <div className="section-heading reveal-on-scroll" style={{ '--reveal-delay': '80ms' }}>
            <span className="eyebrow">Projects</span>
            <h2>Selected work that highlights full-stack execution.</h2>
          </div>
          <div
            className="project-filter-row reveal-on-scroll"
            role="tablist"
            aria-label="Filter projects by technology"
            style={{ '--reveal-delay': '130ms' }}
          >
            {projectTags.map((tag) => (
              <button
                key={tag}
                type="button"
                role="tab"
                className={`filter-chip ${selectedProjectTag === tag ? 'is-active' : ''}`}
                aria-selected={selectedProjectTag === tag}
                onClick={() => setSelectedProjectTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project, projectIndex) => (
              <a
                key={project.title}
                className="project-card-link"
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title}`}
              >
                <article
                  className="glass-card project-card reveal-on-scroll"
                  style={{ '--reveal-delay': `${projectIndex * 110}ms` }}
                >
                  <div className="project-card-top">
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                    <FiArrowRight className="card-arrow" />
                  </div>
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ul className="project-points">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </a>
            ))}
          </div>
        </section>

        <section id="experience" className="section reveal-on-scroll">
          <div className="section-heading reveal-on-scroll" style={{ '--reveal-delay': '80ms' }}>
            <span className="eyebrow">Experience</span>
            <h2>Practical frontend experience with a product mindset.</h2>
          </div>
          <div className="timeline glass-card reveal-on-scroll" style={{ '--reveal-delay': '130ms' }}>
            {experience.map((item, itemIndex) => (
              <article
                key={item.role}
                className="timeline-item reveal-on-scroll"
                style={{ '--reveal-delay': `${itemIndex * 90}ms` }}
              >
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <div className="timeline-meta">
                    <h3>{item.role}</h3>
                    <span>{item.org}</span>
                  </div>
                  <span className="timeline-period">{item.period}</span>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section reveal-on-scroll">
          <div className="section-heading reveal-on-scroll" style={{ '--reveal-delay': '80ms' }}>
            <span className="eyebrow">Contact</span>
            <h2>Let&apos;s connect for internships, roles, or collaboration.</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-links glass-card reveal-on-scroll" style={{ '--reveal-delay': '130ms' }}>
              <a href="mailto:akhilll.2503@gmail.com">
                <FiMail />
                <span>
                  Email
                  <strong>akhilll.2503@gmail.com</strong>
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/akhil-singh-aa3742367"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
                <span>
                  LinkedIn
                  <strong>www.linkedin.com/in/akhil-singh-aa3742367</strong>
                </span>
              </a>
              <a href="https://github.com/AlgoKnight1225" target="_blank" rel="noreferrer">
                <SiGithub />
                <span>
                  GitHub
                  <strong>github.com/AlgoKnight1225</strong>
                </span>
              </a>
              <a href="tel:+919560235669">
                <FiPhone />
                <span>
                  Phone
                  <strong>+91-9560235669</strong>
                </span>
              </a>
            </div>

            <form className="contact-form glass-card reveal-on-scroll" style={{ '--reveal-delay': '190ms' }}>
              <div className="form-row">
                <label>
                  Name
                  <input type="text" name="name" placeholder="Your name" />
                </label>
                <label>
                  Email
                  <input type="email" name="email" placeholder="Your email" />
                </label>
              </div>
              <label>
                Message
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell me about your opportunity or project..."
                />
              </label>
              <button type="submit" className="button button-primary">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-links">
          <a href="#hero">Back to top</a>
          <a href="https://github.com/AlgoKnight1225" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/akhil-singh-aa3742367" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
