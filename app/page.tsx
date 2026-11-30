'use client'

import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  Trophy,
  X,
} from 'lucide-react'
import {
  cvAthletics,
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
  const [expandedExperience, setExpandedExperience] = useState<string | null>(cvExperience[0]?.id || null)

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
        {/* ==================== HOME / HERO ==================== */}
        <section className="hero section-pad tab-panel" id="home" hidden={activeTab !== 'home'}>
          <div className="hero-copy">
            <h2>Hi,</h2>
            <br />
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
            </div>
          </div>
          <div className="hero-visual">
            <img
              className="hero-photo"
              src="/hero-image.jpeg"
              alt="Sahan Madusanka standing beside a colorful sculpture in front of a modern campus building"
            />
          </div>
        </section>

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
                  <span className="project-index">0{index + 1}</span>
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
                      {!project.githubUrl && !project.articleUrl && !project.videoUrl && !project.canvaUrl && (
                        <ArrowUpRight size={14} />
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ==================== PUBLICATIONS & BLOGS ==================== */}
        <section className="portfolio-space section-pad tab-panel" id="publications" hidden={activeTab !== 'publications'}>
          <div className="section-heading">
            <h2>Publications &amp; Blogs</h2>
          </div>
          <div className="publication-grid">
            {cvPublications.map((item, index) => {
              const thumbSrc = item.thumbnail || null
              return (
                <article className={`blog-card ${thumbSrc ? 'has-thumb' : ''}`} key={item.id}>
                  {thumbSrc && (
                    <a
                      href={item.href || '#'}
                      target={item.href ? '_blank' : undefined}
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
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noreferrer">
                          {item.title}
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    {item.summary && <p className="blog-summary">{item.summary}</p>}
                    <p className="blog-detail">{item.detail}</p>
                    {item.href && (
                      <div className="blog-footer">
                        <a
                          className="blog-cta"
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Read {item.venue === 'Medium' ? 'on Medium' : 'Publication'}{' '}
                          <ArrowUpRight size={14} />
                        </a>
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
            <h2>Experience</h2>
          </div>
          <div className="space-list experience-list">
            {cvExperience.map((item) => {
              const isExpanded = expandedExperience === item.id
              return (
                <article
                  className={isExpanded ? 'experience-item expanded' : 'experience-item'}
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedExperience(isExpanded ? null : item.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setExpandedExperience(isExpanded ? null : item.id)
                    }
                  }}
                >
                  <span>{item.period}</span>
                  <div className="experience-content">
                    <h3>{item.title}</h3>
                    <h4>{item.place}</h4>
                    <p>{item.detail}</p>
                    {item.images?.length > 0 && (
                      <div className="experience-images">
                        {item.images.map((image, imageIndex) => (
                          <img
                            src={image}
                            alt={`${item.title} ${imageIndex + 1}`}
                            key={`${item.id}-image-${imageIndex}`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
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

              {cvRecognitions.map((recognition) => (
                <div className="spotlight-card" key={recognition.id}>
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
              ))}
            </div>

            {/* Competitions & Robotics */}
            <div className="achievement-block">
              <div className="achievement-block-header">
                <h3>
                  <Award size={20} color="var(--signal)" /> Competitions &amp; Robotics
                </h3>
                <p>National-level IoT, robotics, and micromouse competitions.</p>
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
                      <img
                        src={comp.image}
                        alt={`${comp.title}`}
                        style={{
                          width: '100%',
                          height: '180px',
                          objectFit: 'cover',
                          borderRadius: '6px',
                          marginTop: '0.75rem',
                          border: '1px solid var(--line)',
                        }}
                      />
                    )}
                    {comp.link && (
                      <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
                        <a
                          href={comp.link}
                          target="_blank"
                          rel="noreferrer"
                          className="blog-cta"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}
                        >
                          View Announcement <ArrowUpRight size={12} />
                        </a>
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
          <h2>Let&apos;s talk</h2>
          <div className="contact-row">
            <a className="email-link" href={`mailto:${cvProfile.email}`}>
              {cvProfile.email}
              <ArrowUpRight />
            </a>
            <div className="contact-links">
              <a href={cvProfile.linkedin} target="_blank" rel="noreferrer">
                <Code2 size={18} /> LinkedIn
              </a>
              <a href={cvProfile.github} target="_blank" rel="noreferrer">
                <Code2 size={18} /> GitHub
              </a>
              <a href={`tel:${cvProfile.phone.replace(/\s+/g, '')}`}>
                <Phone size={18} /> {cvProfile.phone}
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ==================== PROJECT DETAILS MODAL ==================== */}
      {selectedProject && (
        <div className="project-modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
          <dialog open className="project-modal" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">
              <X />
            </button>
            <p className="eyebrow">{projectCategoryText(selectedProject)} · {selectedProject.year}</p>
            <h2 id="project-title">{selectedProject.title}</h2>
            <p style={{ color: 'var(--signal)', fontWeight: 500, marginBottom: '1rem' }}>
              {selectedProject.subtitle}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', margin: '1rem 0 1.5rem' }}>
              {selectedProject.description.map((bullet, idx) => (
                <p key={idx} style={{ margin: 0, lineHeight: 1.6, color: 'var(--ink-soft)' }}>
                  • {bullet}
                </p>
              ))}
            </div>

            {selectedProject.metrics?.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', margin: '1.25rem 0' }}>
                {selectedProject.metrics.map((m, idx) => (
                  <div key={idx} style={{ padding: '0.75rem 1rem', background: 'var(--background)', border: '1px solid var(--line)', borderRadius: '4px' }}>
                    <div style={{ font: '11px monospace', color: 'var(--signal)', textTransform: 'uppercase' }}>{m.label}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', marginTop: '0.2rem' }}>{m.value}</div>
                  </div>
                ))}
              </div>
            )}

            {selectedProject.images && selectedProject.images.length > 0 && (
              <div className="modal-gallery">
                {selectedProject.images.map((image, imageIndex) => (
                  <img
                    src={image}
                    alt={`${selectedProject.title} detail ${imageIndex + 1}`}
                    key={`${selectedProject.id}-detail-${imageIndex}`}
                  />
                ))}
              </div>
            )}

            <div className="tags" style={{ marginTop: '1.25rem' }}>
              {selectedProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            {(selectedProject.githubUrl ||
              selectedProject.articleUrl ||
              selectedProject.videoUrl ||
              selectedProject.canvaUrl) && (
              <div
                style={{
                  marginTop: '1.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--line)',
                  display: 'flex',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                {selectedProject.githubUrl && (
                  <a
                    className="button button-solid"
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <Code2 size={16} /> Repository <ExternalLink size={14} />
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
                    <BookOpen size={16} /> Medium Article <ExternalLink size={14} />
                  </a>
                )}
                {selectedProject.videoUrl && (
                  <a
                    className="button"
                    style={{
                      border: '1px solid var(--line)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                    }}
                    href={selectedProject.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={16} /> YouTube Demo
                  </a>
                )}
                {selectedProject.canvaUrl && (
                  <a
                    className="button"
                    style={{
                      border: '1px solid var(--line)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                    }}
                    href={selectedProject.canvaUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={16} /> Canva Presentation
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
