'use client'

import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sun,
  Trophy,
  X,
} from 'lucide-react'
import {
  cvAthletics,
  cvBlogs,
  cvCertifications,
  cvCompetitions,
  cvCoursework,
  cvEducation,
  cvExperience,
  cvLeadership,
  cvProfile,
  cvProjects,
  cvPublications,
  cvRecognitions,
  cvReferences,
  cvSkills,
  type ProjectItem,
} from '@/src/data/cvData'
import { categories, navItems } from '@/src/data/portfolioData'
import { TechIcon } from '@/src/components/TechIcon'

export default function Page() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [contactNote, setContactNote] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cvProfile.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  }

  const defaultEmailSubject = 'General Inquiry'
  const mailtoHref = `mailto:${cvProfile.email}?subject=${encodeURIComponent(
    defaultEmailSubject
  )}&body=${encodeURIComponent(
    contactNote.trim() || 'Hi Sahan,\n\nI would like to connect with you.'
  )}`

  const visibleProjects =
    filter === 'All'
      ? cvProjects
      : cvProjects.filter((project) => project.categories?.includes(filter as Exclude<typeof filter, 'All'>))

  const projectCategoryText = (project: ProjectItem) => project.categories?.join(' · ') || 'Engineering'

  const selectTab = (tab: string) => {
    // Normalise legacy or alias tabs
    if (tab === 'university-life') tab = 'achievements'
    setActiveTab(tab)
    setMenuOpen(false)
  }

  const isTabActive = (tabName: string) => {
    if (tabName === 'achievements' && activeTab === 'university-life') return true
    if (tabName === 'university-life' && activeTab === 'achievements') return true
    return activeTab === tabName
  }

  return (
    <main className="portfolio-app">
      <header className="site-header">
        <button className="wordmark" onClick={() => selectTab('home')}>
          <img src="/logo.svg" alt={cvProfile.name} />
        </button>
        <nav className={menuOpen ? 'nav-open' : ''}>
          {navItems.map((item) => {
            const tabId = item.href.slice(1)
            return (
              <button
                key={item.href}
                className={isTabActive(tabId) ? 'active' : ''}
                onClick={() => selectTab(tabId)}
              >
                {item.label}
              </button>
            )
          })}
          {menuOpen && (
            <button
              className={`mobile-only-talk ${isTabActive('contact') ? 'active' : ''}`}
              onClick={() => selectTab('contact')}
            >
              Let&apos;s talk
            </button>
          )}
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <button
          className="theme-toggle"
          onClick={() => {
            const nextTheme = themeMode === 'light' ? 'dark' : 'light'
            setThemeMode(nextTheme)
            document.documentElement.dataset.mode = nextTheme
          }}
          aria-label={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} theme`}
          title={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} theme`}
        >
          {themeMode === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <button
          className={`header-status ${isTabActive('contact') ? 'active' : ''}`}
          onClick={() => selectTab('contact')}
          aria-label="Let's talk"
        >
          <i />
          Let&apos;s talk
        </button>
      </header>

      <div className="tab-stage">
        {/* ==================== HOME / HERO & BLOGS ==================== */}
        <div className="tab-panel" id="home" hidden={activeTab !== 'home'}>
          <section className="hero section-pad">
            <div className="hero-copy">
              <h1>
                I&apos;m <em>{cvProfile.name}</em>
              </h1>
              <p className="hero-intro">{cvProfile.summary}</p>
              <div className="hero-actions">
                <button className="button button-solid" onClick={() => selectTab('projects')}>
                  Explore my work <ArrowDownRight size={16} />
                </button>
                <button className="text-link" onClick={() => selectTab('contact')}>
                  Let&apos;s talk <ArrowUpRight size={16} />
                </button>
                <a
                  className="text-link"
                  href={cvProfile.googleScholar}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GraduationCap size={14} /> Google Scholar <ArrowUpRight size={16} />
                </a>
              </div>

              {/* Latest Technical Writing Callout directly visible in first look */}
              {cvBlogs.length > 0 && (
                <div className="hero-featured-article">
                  <div className="hero-featured-header">
                    <span className="hero-featured-label">
                      <span className="live-dot" /> LATEST WRITING
                    </span>
                    <a
                      href="#home-blogs"
                      onClick={(e) => {
                        e.preventDefault()
                        document.getElementById('home-blogs')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="hero-view-all-link"
                    >
                      View details ↓
                    </a>
                  </div>
                  <a
                    href={cvBlogs[0].href}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-article-card"
                    title="Read on Medium"
                  >
                    {cvBlogs[0].thumbnail && (
                      <img
                        src={cvBlogs[0].thumbnail}
                        alt={cvBlogs[0].title}
                        className="hero-article-thumb"
                      />
                    )}
                    <div className="hero-article-body">
                      <span className="hero-article-title">{cvBlogs[0].title}</span>
                      <span className="hero-article-meta">
                        {cvBlogs[0].venue}
                        {cvBlogs[0].readTime ? ` · ${cvBlogs[0].readTime}` : ''} <ArrowUpRight size={12} />
                      </span>
                    </div>
                  </a>
                </div>
              )}
            </div>
            <div className="hero-visual">
              <img
                className="hero-photo"
                src="/hero-image.jpeg"
                alt="Sahan Madusanka standing beside a colorful sculpture in front of a modern campus building"
              />
            </div>
          </section>

          {/* Technical Blogs on Home */}
          <section
            id="home-blogs"
            className="portfolio-space section-pad home-blogs-section"
            style={{ borderTop: '1px solid var(--line)', paddingTop: '2.25rem' }}
          >
            <div className="section-heading">
              <span className="eyebrow">Technical Articles</span>
              <h2>Featured Blogs</h2>
            </div>
            <div className="publication-grid">
              {cvBlogs.map((item, index) => {
                const thumbSrc = item.thumbnail || null
                return (
                  <article className={`blog-card ${thumbSrc ? 'has-thumb' : ''}`} key={item.id}>
                    {thumbSrc && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="blog-thumb-link"
                      >
                        <img
                          src={thumbSrc}
                          alt={item.title}
                          className="blog-thumb-img"
                        />
                      </a>
                    )}
                    <div className="blog-content">
                      <div className="blog-top">
                        <span className="blog-index">0{index + 1}</span>
                        {item.badge && <span className="blog-badge">{item.badge}</span>}
                        {item.venue && <span className="blog-badge">{item.venue}</span>}
                        {item.readTime && <span className="blog-read-time">{item.readTime}</span>}
                      </div>
                      <h3 className="blog-title">
                        <a href={item.href} target="_blank" rel="noreferrer">
                          {item.title}
                        </a>
                      </h3>
                      {item.summary && <p className="blog-summary">{item.summary}</p>}
                      <p className="blog-detail">{item.detail}</p>
                      <div className="blog-footer">
                        <a
                          className="blog-cta"
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Read on Medium <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        </div>

        {/* ==================== PROJECTS ==================== */}
        <section className="work section-pad tab-panel" id="projects" hidden={activeTab !== 'projects'}>
          <div className="section-heading">
            <h2>Projects</h2>
          </div>
          <div className="filter-row">
            {categories.map((category) => (
              <button
                key={category}
                className={filter === category ? 'active' : ''}
                onClick={() => setFilter(category)}
              >
                {category}
                <sup>
                  {category === 'All'
                    ? cvProjects.length
                    : cvProjects.filter((project) =>
                      project.categories?.includes(category as Exclude<typeof category, 'All'>)
                    ).length}
                </sup>
              </button>
            ))}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <article
                className={`project-card project-${index}`}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') setSelectedProject(project)
                }}
              >
                <div className="project-top">
                  <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="project-category">{projectCategoryText(project)}</span>
                </div>
                {project.images && project.images[0] && (
                  <img
                    className="project-thumb"
                    src={project.images[0]}
                    alt={`${project.title} preview`}
                    key={`${project.id}-thumb`}
                  />
                )}
                <div className="project-card-copy">
                  <span className="eyebrow" style={{ marginTop: '0.75rem' }}>{project.year}</span>
                  <h3>{project.title}</h3>
                  <p>{project.subtitle}</p>
                  <div className="project-card-footer">
                    <span>View details</span>
                    <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                          title="GitHub Repository"
                        >
                          Code <ExternalLink size={12} />
                        </a>
                      )}
                      {project.firmwareUrl && (
                        <a
                          href={project.firmwareUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                          title="Firmware Repository"
                        >
                          Firmware <ExternalLink size={12} />
                        </a>
                      )}
                      {project.articleUrl && (
                        <a
                          href={project.articleUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                          title="Medium Article"
                        >
                          Article <ExternalLink size={12} />
                        </a>
                      )}
                      {project.paperUrl && (
                        <a
                          href={project.paperUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                          title="View Paper via DOI"
                        >
                          Paper <ExternalLink size={12} />
                        </a>
                      )}
                      {project.videoUrl && (
                        <a
                          href={project.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                          title="Video Demo"
                        >
                          Video <ExternalLink size={12} />
                        </a>
                      )}
                      {project.canvaUrl && (
                        <a
                          href={project.canvaUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}
                          title="Canva Presentation"
                        >
                          Slides <ExternalLink size={12} />
                        </a>
                      )}
                      {!project.githubUrl && !project.firmwareUrl && !project.articleUrl && !project.paperUrl && !project.videoUrl && !project.canvaUrl && (
                        <ArrowUpRight size={14} />
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ==================== PUBLICATIONS ==================== */}
        <section className="portfolio-space section-pad tab-panel" id="publications" hidden={activeTab !== 'publications'}>
          <div className="section-heading">
            <span className="eyebrow">Peer-Reviewed Research</span>
            <h2>Publications</h2>
          </div>
          <div className="publication-grid">
            {cvPublications.map((item, index) => {
              const thumbSrc = item.thumbnail || null
              return (
                <article className={`blog-card ${thumbSrc ? 'has-thumb' : ''}`} key={item.id}>
                  {thumbSrc && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="blog-thumb-link"
                    >
                      <img
                        src={thumbSrc}
                        alt={item.title}
                        className="blog-thumb-img"
                      />
                    </a>
                  )}
                  <div className="blog-content">
                    <div className="blog-top">
                      <span className="blog-index">0{index + 1}</span>
                      {item.badge && <span className="blog-badge">{item.badge}</span>}
                      {item.venue && <span className="blog-badge">{item.venue}</span>}
                    </div>
                    <h3 className="blog-title">
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noreferrer">
                          {item.title}
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p className="blog-detail" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--signal)' }}>
                      {item.detail}
                    </p>
                    {item.summary && <p className="blog-summary">{item.summary}</p>}
                    {item.href ? (
                      <div className="blog-footer">
                        <a
                          className="blog-cta"
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View Paper via DOI <ArrowUpRight size={14} />
                        </a>
                      </div>
                    ) : (
                      <div className="blog-footer">
                        <span className="blog-cta" style={{ opacity: 0.72, cursor: 'default' }}>
                          Submitted · Under Review
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* ==================== EXPERIENCE ==================== */}
        <section className="portfolio-space section-pad tab-panel" id="experience" hidden={activeTab !== 'experience'}>
          <div className="section-heading">
            <span className="eyebrow">Academic &amp; Research</span>
            <h2>Experience</h2>
          </div>
          <div className="exp-grid">
            {cvExperience.map((item, index) => (
              <article
                className={`exp-card ${item.images?.length > 0 ? 'has-media' : ''}`}
                key={item.id}
              >
                <div className="achieve-card-top">
                  <div className="achieve-badges-group">
                    {item.period.map((period, periodIndex) => (
                      <span className="achieve-badge" key={`${item.id}-period-${periodIndex}`}>
                        {period}
                      </span>
                    ))}
                  </div>
                  <span className="achieve-year">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="exp-title">{item.title}</h3>
                {item.place && (
                  <p className="exp-place">
                    <MapPin size={14} /> <span>{item.place}</span>
                  </p>
                )}
                <p className="exp-desc">{item.detail}</p>
                {item.images?.length > 0 && (
                  <div className="exp-gallery">
                    {item.images.map((image, imageIndex) => (
                      <a
                        href={image}
                        target="_blank"
                        rel="noreferrer"
                        className={`exp-img-wrap ${item.imageFit === 'contain' ? 'exp-img-contain' : ''}`}
                        key={`${item.id}-image-${imageIndex}`}
                        title="View full image"
                      >
                        <img
                          src={image}
                          alt={`${item.title} ${imageIndex + 1}`}
                          className="exp-img"
                        />
                        <span className="gallery-overlay-badge">
                          <ExternalLink size={12} />
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* ==================== ACHIEVEMENTS ==================== */}
        <section
          className="portfolio-space section-pad tab-panel"
          id="achievements"
          hidden={!isTabActive('achievements')}
        >
          <div className="section-heading">
            <h2>Achievements &amp; Honours</h2>
          </div>

          <div className="achievements-wrapper">
            {/* Global Recognitions */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <Trophy size={20} color="var(--signal)" /> Recognitions &amp; Honours
                </h3>
                <p>International awards and global research conference recognition.</p>
              </div>

              {cvRecognitions.map((recognition) => {
                const hasImg = Boolean(recognition.image)
                return (
                  <div
                    className={`spotlight-card ${hasImg ? 'has-media' : ''}`}
                    key={recognition.id}
                  >
                    <div className="spotlight-info">
                      <div className="spotlight-top">
                        <span className="spotlight-badge">{recognition.badge}</span>
                        <span className="spotlight-year">{recognition.year}</span>
                      </div>
                      <h4>{recognition.title}</h4>
                      <p className="spotlight-subtitle">{recognition.subtitle}</p>
                      <p className="spotlight-event">{recognition.event}</p>
                      <p className="spotlight-desc">{recognition.description}</p>
                      {recognition.link && (
                        <div style={{ marginTop: '0.75rem' }}>
                          <a
                            href={recognition.link}
                            target="_blank"
                            rel="noreferrer"
                            className="blog-cta"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.82rem' }}
                          >
                            View Post on LinkedIn <ArrowUpRight size={13} />
                          </a>
                        </div>
                      )}
                    </div>
                    {recognition.image && (
                      <div className="spotlight-media">
                        {recognition.link ? (
                          <a
                            href={recognition.link}
                            target="_blank"
                            rel="noreferrer"
                            title="View post on LinkedIn"
                            style={{ display: 'block' }}
                          >
                            <img
                              src={recognition.image}
                              alt={recognition.title}
                              className="spotlight-img"
                            />
                          </a>
                        ) : (
                          <img
                            src={recognition.image}
                            alt={recognition.title}
                            className="spotlight-img"
                          />
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Competitions */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <Award size={20} color="var(--signal)" /> Competitions
                </h3>
                <p>Product Design, IoT and Robotics</p>
              </div>
              <div className="achieve-grid">
                {cvCompetitions.map((comp) => (
                  <article className="achieve-card" key={comp.id}>
                    <div className="achieve-card-top">
                      <span className="achieve-badge">{comp.award}</span>
                      <span className="achieve-year">{comp.year}</span>
                    </div>
                    <h4>{comp.title}</h4>
                    <p className="achieve-sub">{comp.subtitle}</p>
                    <p className="achieve-organizer">{comp.organizer}</p>
                    {comp.description && <p className="achieve-desc">{comp.description}</p>}
                    {comp.image && (
                      <div className="achieve-img-wrap">
                        {comp.link ? (
                          <a
                            href={comp.link}
                            target="_blank"
                            rel="noreferrer"
                            style={{ display: 'block', height: '100%' }}
                            title="View announcement"
                          >
                            <img
                              src={comp.image}
                              alt={comp.title}
                              className="achieve-img"
                            />
                          </a>
                        ) : (
                          <img
                            src={comp.image}
                            alt={comp.title}
                            className="achieve-img"
                          />
                        )}
                      </div>
                    )}
                    {(comp.link || comp.githubUrl) && (
                      <div
                        style={{
                          marginTop: 'auto',
                          paddingTop: '0.75rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.75rem',
                          flexWrap: 'wrap',
                        }}
                      >
                        {comp.link && (
                          <a
                            href={comp.link}
                            target="_blank"
                            rel="noreferrer"
                            className="blog-cta"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}
                          >
                            View Announcement <ArrowUpRight size={12} />
                          </a>
                        )}
                        {comp.githubUrl && (
                          <a
                            href={comp.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="blog-cta"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}
                            title="GitHub Repository"
                          >
                            <Code2 size={12} /> Code <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Sports & University Colors */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <Trophy size={20} color="var(--signal)" /> Athletics &amp; University Colors
                </h3>
                <p>Inter-university championships and individual sports honors.</p>
              </div>
              <div className="achieve-grid">
                {cvAthletics.map((athletic) => (
                  <article className="achieve-card" key={athletic.id}>
                    <div className="achieve-card-top">
                      <span className="achieve-badge">{athletic.badge}</span>
                      <span className="achieve-year">{athletic.period}</span>
                    </div>
                    <h4>{athletic.title}</h4>
                    <p className="achieve-organizer">{athletic.organization}</p>
                    <p className="achieve-desc">{athletic.description}</p>
                    {athletic.image && (
                      <div style={{ marginTop: 'auto', paddingTop: '0.85rem' }}>
                        <div className="achieve-img-wrap achieve-img-contain" style={{ marginTop: 0 }}>
                          <a
                            href={athletic.image}
                            target="_blank"
                            rel="noreferrer"
                            style={{ display: 'block', height: '100%' }}
                            title="View full image"
                          >
                            <img
                              src={athletic.image}
                              alt={athletic.title}
                              className="achieve-img"
                            />
                          </a>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Student Leadership */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <GraduationCap size={20} color="var(--signal)" /> Student Leadership
                </h3>
                <p>Professional IEEE societies and technical student communities.</p>
              </div>
              <div className="achieve-grid">
                {cvLeadership.map((leader) => (
                  <article className="achieve-card" key={leader.id}>
                    <div className="achieve-card-top">
                      <span className="achieve-badge">{leader.role}</span>
                      <span className="achieve-year">{leader.period}</span>
                    </div>
                    <h4>{leader.organization}</h4>
                    <p className="achieve-sub">{leader.chapter}</p>
                    <p className="achieve-desc">{leader.description}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Certifications (Small Individual Cards) */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <BookOpen size={20} color="var(--signal)" /> Certifications
                </h3>
                <p>Verified professional certifications and specialized courses.</p>
              </div>
              <div className="cert-grid">
                {cvCertifications.map((cert) => (
                  <article className="cert-card" key={cert.id}>
                    <span className="cert-issuer">{cert.issuer}</span>
                    <h4>{cert.title}</h4>
                    <p>{cert.description}</p>
                    {cert.link && (
                      <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noreferrer"
                          className="blog-cta"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem' }}
                        >
                          View Credential <ArrowUpRight size={12} />
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== EDUCATION & SKILLS ==================== */}
        <section className="portfolio-space section-pad tab-panel" id="education" hidden={activeTab !== 'education'}>
          <div className="section-heading">
            <h2>Education &amp; Skills</h2>
          </div>

          <div className="education-wrapper">
            {/* Education */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <GraduationCap size={20} color="var(--signal)" /> Academic Education
                </h3>
                <p>Higher education and foundational secondary academic background.</p>
              </div>
              <div className="edu-grid">
                {cvEducation.map((edu) => (
                  <article className="edu-card" key={edu.id}>
                    <div className="edu-card-top">
                      <span className="edu-period">{edu.period}</span>
                      <span className="edu-loc">{edu.location}</span>
                    </div>
                    <h3>{edu.institution}</h3>
                    <p className="edu-degree">{edu.degree}</p>
                    {edu.status && <div className="edu-status">{edu.status}</div>}
                    <ul className="edu-highlights">
                      {edu.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <Code2 size={20} color="var(--signal)" /> Technical Skills &amp; Platforms
                </h3>
                <p>Engineering toolchain, embedded architectures, and programming proficiency.</p>
              </div>
              <div className="skills-container">
                <div className="skill-category">
                  <h4 className="skill-category-title">Hardware Platforms</h4>
                  <div className="skill-chips">
                    {cvSkills.hardwarePlatforms.map((skill) => (
                      <span className="skill-chip" key={skill}>
                        <TechIcon name={skill} size={24} />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="skill-category">
                  <h4 className="skill-category-title">Developer Tools &amp; EDA</h4>
                  <div className="skill-chips">
                    {cvSkills.developerTools.map((skill) => (
                      <span className="skill-chip" key={skill}>
                        <TechIcon name={skill} size={24} />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="skill-category">
                  <h4 className="skill-category-title">Programming &amp; HDLs</h4>
                  <div className="skill-chips">
                    {cvSkills.programmingAndHdls.map((skill) => (
                      <span className="skill-chip" key={skill}>
                        <TechIcon name={skill} size={24} />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="skill-category">
                  <h4 className="skill-category-title">Other &amp; Environments</h4>
                  <div className="skill-chips">
                    {cvSkills.other.map((skill) => (
                      <span className="skill-chip" key={skill}>
                        <TechIcon name={skill} size={24} />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="skill-category">
                  <h4 className="skill-category-title">Interest Areas</h4>
                  <div className="skill-chips">
                    {cvSkills.interestAreas.map((skill) => (
                      <span className="skill-chip" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Key Coursework */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <BookOpen size={20} color="var(--signal)" /> Key Undergraduate Coursework
                </h3>
                <p>Rigorous undergraduate courses completed at University of Moratuwa.</p>
              </div>
              <div className="coursework-chips">
                {cvCoursework.map((course) => (
                  <span className="coursework-chip" key={course}>
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Academic & Professional References */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <Award size={20} color="var(--signal)" /> Academic &amp; Professional References
                </h3>
                <p>Faculty members and research supervisors from Monash University and University of Moratuwa.</p>
              </div>
              <div className="ref-grid">
                {cvReferences.map((ref) => (
                  <article className="ref-card" key={ref.id}>
                    <h4>{ref.name}</h4>
                    {ref.qualifications && <p className="ref-qualifications">{ref.qualifications}</p>}
                    <p className="ref-title">{ref.title}</p>
                    <p className="ref-dept">
                      {ref.department}, {ref.institution}, {ref.location}
                    </p>
                    <a className="ref-email" href={`mailto:${ref.email}`}>
                      <Mail size={14} /> {ref.email}
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CV ==================== */}
        <section className="portfolio-space section-pad tab-panel" id="cv" hidden={activeTab !== 'cv'}>
          <div className="section-heading">
            <h2>Curriculum Vitae</h2>
          </div>
          <div className="cv-panel">
            <div>
              <span className="eyebrow">CV / PDF</span>
              <h3>{cvProfile.name}</h3>
              <p>{cvProfile.title} — {cvProfile.specialization}</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                className="button button-solid"
                href={cvProfile.cvUrl}
                target="_blank"
                rel="noreferrer"
                download="CV_Sahan_Madusanka.pdf"
              >
                <Download size={16} /> Download CV
              </a>
              <a
                className="button"
                style={{ border: '1px solid var(--line)' }}
                href={cvProfile.cvUrl}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={16} /> View Full PDF
              </a>
            </div>
          </div>
        </section>

        {/* ==================== LET'S TALK ==================== */}
        <section className="contact section-pad tab-panel" id="contact" hidden={activeTab !== 'contact'}>
          <div className="contact-header">
            <span className="contact-status-pill">
              <span className="live-dot" />
              Open to Collaboration &middot; {cvProfile.location}
            </span>
            <h2>
              Let&apos;s <em>talk</em>.
            </h2>
          </div>

          <div className="contact-grid">
            {/* Left: Primary Direct Outreach & Quick Email Composer */}
            <div className="contact-primary-card">
              <div className="contact-email-box">
                <div className="contact-email-meta">
                  <span className="eyebrow">Direct Email</span>
                  <a className="contact-email-address" href={`mailto:${cvProfile.email}`}>
                    {cvProfile.email}
                  </a>
                </div>
                <button
                  type="button"
                  className={`copy-email-btn ${copiedEmail ? 'copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={14} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="contact-meta-strip">
                <a className="contact-meta-pill" href={`tel:${cvProfile.phone.replace(/\s+/g, '')}`}>
                  <Phone size={14} />
                  <span>{cvProfile.phone}</span>
                </a>
                <span className="contact-meta-pill">
                  <MapPin size={14} />
                  <span>{cvProfile.location}</span>
                </span>
              </div>

              <div className="contact-composer">
                <textarea
                  className="contact-note-input"
                  rows={3}
                  value={contactNote}
                  onChange={(e) => setContactNote(e.target.value)}
                  placeholder="Write a brief message (opens pre-filled in your email app)..."
                />
                <div className="contact-actions-row">
                  <a className="button button-solid" href={mailtoHref}>
                    <Send size={14} /> Send Email
                  </a>
                  <a
                    className="button modal-outline-btn"
                    href={cvProfile.cvUrl}
                    target="_blank"
                    rel="noreferrer"
                    download="CV_Sahan_Madusanka.pdf"
                  >
                    <Download size={14} /> Download CV
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Profile & Research Channels */}
            <div className="contact-channels-col">
              <div className="contact-channels-grid">
                <a
                  className="contact-channel-card"
                  href={cvProfile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="contact-channel-top">
                    <span className="contact-channel-logo">
                      <TechIcon name="linkedin" size={24} />
                    </span>
                    <div className="contact-channel-meta">
                      <span className="contact-channel-badge">Network</span>
                      <ArrowUpRight size={16} className="contact-channel-arrow" />
                    </div>
                  </div>
                  <h3>LinkedIn</h3>
                  <p className="contact-channel-handle">{cvProfile.linkedinHandle}</p>
                </a>

                <a
                  className="contact-channel-card"
                  href={cvProfile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="contact-channel-top">
                    <span className="contact-channel-logo">
                      <TechIcon name="github" size={24} />
                    </span>
                    <div className="contact-channel-meta">
                      <span className="contact-channel-badge">Repositories</span>
                      <ArrowUpRight size={16} className="contact-channel-arrow" />
                    </div>
                  </div>
                  <h3>GitHub</h3>
                  <p className="contact-channel-handle">@{cvProfile.githubHandle}</p>
                </a>

                <a
                  className="contact-channel-card"
                  href={cvProfile.googleScholar}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="contact-channel-top">
                    <span className="contact-channel-logo">
                      <TechIcon name="scholar" size={24} />
                    </span>
                    <div className="contact-channel-meta">
                      <span className="contact-channel-badge">Research</span>
                      <ArrowUpRight size={16} className="contact-channel-arrow" />
                    </div>
                  </div>
                  <h3>Google Scholar</h3>
                  <p className="contact-channel-handle">Publications &amp; Citations</p>
                </a>

                <a
                  className="contact-channel-card"
                  href="https://medium.com/@SPSMadusanka"
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="contact-channel-top">
                    <span className="contact-channel-logo">
                      <TechIcon name="medium" size={24} />
                    </span>
                    <div className="contact-channel-meta">
                      <span className="contact-channel-badge">Articles</span>
                      <ArrowUpRight size={16} className="contact-channel-arrow" />
                    </div>
                  </div>
                  <h3>Medium</h3>
                  <p className="contact-channel-handle">@SPSMadusanka</p>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ==================== PROJECT DETAILS MODAL ==================== */}
      {selectedProject && (
        <div className="project-modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
          <dialog open className="project-modal" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">
              <X size={18} />
            </button>

            {/* Modal Header */}
            <header className="modal-header">
              <span className="eyebrow">{projectCategoryText(selectedProject)} · {selectedProject.year}</span>
              <h2 id="project-title">{selectedProject.title}</h2>
              {selectedProject.subtitle && (
                <p className="modal-subtitle">{selectedProject.subtitle}</p>
              )}
            </header>

            {/* Metrics Grid */}
            {selectedProject.metrics?.length > 0 && (
              <div className="modal-metrics-grid">
                {selectedProject.metrics.map((m, idx) => (
                  <div key={idx} className="modal-metric-card">
                    <span className="modal-metric-label">{m.label}</span>
                    <span className="modal-metric-value">{m.value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Description Bullets */}
            <div className="modal-body-section">
              <span className="modal-section-title">Key Engineering Highlights</span>
              <ul className="modal-bullet-list">
                {selectedProject.description.map((bullet, idx) => (
                  <li key={idx} className="modal-bullet-item">
                    <span className="bullet-point">▸</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Gallery */}
            {selectedProject.images && selectedProject.images.length > 0 && (
              <div className="modal-body-section">
                <span className="modal-section-title">Gallery &amp; Hardware Artifacts</span>
                <div className="modal-gallery">
                  {selectedProject.images.map((image, imageIndex) => {
                    const caption = selectedProject.imageCaptions?.[image]
                    return (
                      <figure
                        className="modal-gallery-item"
                        key={`${selectedProject.id}-detail-${imageIndex}`}
                      >
                        <a
                          href={image}
                          target="_blank"
                          rel="noreferrer"
                          className="modal-gallery-thumb"
                          title={caption ? `${caption} (Click to view full image)` : 'Click to view full image'}
                        >
                          <img
                            src={image}
                            alt={caption || `${selectedProject.title} detail ${imageIndex + 1}`}
                          />
                          <span className="gallery-overlay-badge">
                            <ExternalLink size={12} />
                          </span>
                        </a>
                        {caption && (
                          <figcaption className="modal-gallery-caption">
                            {caption}
                          </figcaption>
                        )}
                      </figure>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Tags */}
            {selectedProject.tags?.length > 0 && (
              <div className="modal-body-section">
                <span className="modal-section-title">Domain &amp; Tools</span>
                <div className="tags modal-tags">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {(selectedProject.githubUrl ||
              selectedProject.firmwareUrl ||
              selectedProject.articleUrl ||
              selectedProject.paperUrl ||
              selectedProject.videoUrl ||
              selectedProject.canvaUrl) && (
                <div className="modal-actions-bar">
                  {selectedProject.githubUrl && (
                    <a
                      className="button button-solid"
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <Code2 size={15} /> Code Repository <ExternalLink size={13} />
                    </a>
                  )}
                  {selectedProject.firmwareUrl && (
                    <a
                      className="button button-solid"
                      href={selectedProject.firmwareUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <Code2 size={15} /> Firmware Repository <ExternalLink size={13} />
                    </a>
                  )}
                  {selectedProject.articleUrl && (
                    <a
                      className="button button-solid"
                      href={selectedProject.articleUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <BookOpen size={15} /> Medium Article <ExternalLink size={13} />
                    </a>
                  )}
                  {selectedProject.paperUrl && (
                    <a
                      className="button button-solid"
                      href={selectedProject.paperUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <BookOpen size={15} /> View Paper via DOI <ExternalLink size={13} />
                    </a>
                  )}
                  {selectedProject.videoUrl && (
                    <a
                      className="button modal-outline-btn"
                      href={selectedProject.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <ExternalLink size={15} /> Video Demo
                    </a>
                  )}
                  {selectedProject.canvaUrl && (
                    <a
                      className="button modal-outline-btn"
                      href={selectedProject.canvaUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <ExternalLink size={15} /> Presentation
                    </a>
                  )}
                </div>
              )}
          </dialog>
        </div>
      )}
    </main>
  )
}
