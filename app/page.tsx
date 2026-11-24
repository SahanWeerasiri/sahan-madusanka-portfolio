'use client'

import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Code2, Download, ExternalLink, Menu, Moon, Phone, Sun, X } from 'lucide-react'
import { emptyPortfolioData, fetchPortfolioData, normalizeImageSrc, type PortfolioFirestoreData, type ProjectRecord } from '@/src/data/firestoreData'
import { categories, navItems, siteConfig } from '@/src/data/portfolioData'

export default function Page() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light')
  const [portfolio, setPortfolio] = useState<PortfolioFirestoreData>(emptyPortfolioData)
  const [loading, setLoading] = useState(true)
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null)
  const [expandedExperience, setExpandedExperience] = useState<string | null>(null)

  const visibleProjects =
    filter === 'All'
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.categories?.includes(filter as Exclude<typeof filter, 'All'>))

  const projectCategoryText = (project: ProjectRecord) => project.categories?.join(' · ') || project.category || 'Uncategorized'
  const stripHtml = (value: string) => value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const sanitizeRichText = (value: string) =>
    value.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '').replace(/\s(?:on[a-z]+|style)=(["']).*?\1/gi, '').replace(/javascript:/gi, '')

  useEffect(() => {
    fetchPortfolioData()
      .then(setPortfolio)
      .catch(() => setPortfolio(emptyPortfolioData))
      .finally(() => setLoading(false))
  }, [])

  const selectTab = (tab: string) => {
    setActiveTab(tab)
    setMenuOpen(false)
  }

  return (
    <main className="portfolio-app">
      <header className="site-header">
        <button className="wordmark" onClick={() => selectTab('home')}>
          <img src="/logo.png" alt="Sahan Madusanka" />
        </button>
        <nav className={menuOpen ? 'nav-open' : ''}>
          {navItems.map((item) => (
            <button
              key={item.href}
              className={activeTab === item.href.slice(1) ? 'active' : ''}
              onClick={() => selectTab(item.href.slice(1))}
            >
              {item.label}
            </button>
          ))}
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
        <button className="header-status" onClick={() => selectTab('contact')}>
          <i />
          {siteConfig.availability}
        </button>
      </header>

      <div className="tab-stage">
        <section className="hero section-pad tab-panel" id="home" hidden={activeTab !== 'home'}>
          <div className="hero-copy">
            <h2>Hi,</h2>
            <br />
            <h1>
              I&apos;m <em>Sahan Madusanka</em>
            </h1>
            <p className="hero-intro">{siteConfig.intro}</p>
            <div className="hero-actions">
              <button className="button button-solid" onClick={() => selectTab('projects')}>
                Explore my work <ArrowDownRight size={16} />
              </button>
              <button className="text-link" onClick={() => selectTab('contact')}>
                Contact <ArrowUpRight size={16} />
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
                    ? portfolio.projects.length
                    : portfolio.projects.filter((project) => project.categories?.includes(category as Exclude<typeof category, 'All'>)).length}
                </sup>
              </button>
            ))}
          </div>
          <div className="project-grid">
            {loading ? (
              <p>Loading projects…</p>
            ) : (
              visibleProjects.map((project, index) => (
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
                  {project.images?.map((image, imageIndex) => {
                    const src = normalizeImageSrc(image)
                    return imageIndex === 0 && src ? (
                      <img
                        className="project-thumb"
                        src={src}
                        alt={`${project.title} preview`}
                        key={`${project.id}-thumb`}
                        referrerPolicy="no-referrer"
                      />
                    ) : null
                  })}
                  <div className="project-card-copy">
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="project-card-footer">
                      <span>View details</span>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                        >
                          Repository <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <section className="portfolio-space section-pad tab-panel" id="publications" hidden={activeTab !== 'publications'}>
          <div className="section-heading">
            <h2>Publications</h2>
          </div>
          <div className="space-list">
            {loading ? (
              <p>Loading publications…</p>
            ) : (
              portfolio.publications.map((item, index) => (
                <a
                  className="space-list-link"
                  href={item.href || undefined}
                  target={item.href ? '_blank' : undefined}
                  rel="noreferrer"
                  key={item.id}
                >
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  {item.href && <ExternalLink size={16} />}
                </a>
              ))
            )}
          </div>
        </section>

        <section className="portfolio-space section-pad tab-panel" id="cv" hidden={activeTab !== 'cv'}>
          <div className="section-heading">
            <h2>CV</h2>
          </div>
          <div className="cv-panel">
            <div>
              <span className="eyebrow">CV / PDF</span>
              <h3>{siteConfig.name}</h3>
              <p>{siteConfig.role}</p>
            </div>
            <a className="button button-solid" href={portfolio.cvUrl} target="_blank" rel="noreferrer" download>
              <Download size={16} /> Download CV
            </a>
          </div>
        </section>

        <section className="portfolio-space section-pad tab-panel" id="experience" hidden={activeTab !== 'experience'}>
          <div className="section-heading">
            <h2>Experience</h2>
          </div>
          <div className="space-list experience-list">
            {loading ? (
              <p>Loading experience…</p>
            ) : (
              portfolio.experience.map((item) => {
                const isExpanded = expandedExperience === item.id
                const plainDetail = stripHtml(item.detail)
                const preview = plainDetail.length > 100 ? `${plainDetail.slice(0, 100).trimEnd()}...` : plainDetail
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
                      {isExpanded ? (
                        <div className="rich-text" dangerouslySetInnerHTML={{ __html: sanitizeRichText(item.detail) }} />
                      ) : (
                        <p>{preview}</p>
                      )}
                      {isExpanded && item.images?.length ? (
                        <div className="experience-images">
                          {item.images.map((image, imageIndex) => {
                            const src = normalizeImageSrc(image)
                            return src ? (
                              <img
                                src={src}
                                alt={`${item.title} ${imageIndex + 1}`}
                                key={`${item.id}-image-${imageIndex}`}
                                referrerPolicy="no-referrer"
                              />
                            ) : null
                          })}
                        </div>
                      ) : null}
                    </div>
                  </article>
                )
              })
            )}
          </div>
        </section>

        <section className="portfolio-space section-pad tab-panel" id="university-life" hidden={activeTab !== 'university-life'}>
          <div className="section-heading">
            <h2>Achievements</h2>
          </div>
          <div className="campus-grid">
            {loading ? (
              <p>Loading achievements…</p>
            ) : (
              portfolio.universityLife.map((item, index) => (
                <article key={item.id}>
                  <span className="eyebrow">0{index + 1}</span>
                  <h3>{item.sectionTitle}</h3>
                  <p>{item.text}</p>
                  {item.images?.map((image, imageIndex) => {
                    const src = normalizeImageSrc(image)
                    return src ? (
                      <img
                        className="campus-image"
                        src={src}
                        alt={`${item.sectionTitle} ${imageIndex + 1}`}
                        key={`${item.id}-image-${imageIndex}`}
                        referrerPolicy="no-referrer"
                      />
                    ) : null
                  })}
                </article>
              ))
            )}
          </div>
        </section>

        <section className="contact section-pad tab-panel" id="contact" hidden={activeTab !== 'contact'}>
          <h2>Contact</h2>
          <div className="contact-row">
            <a className="email-link" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
              <ArrowUpRight />
            </a>
            <div className="contact-links">
              <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
                <Code2 size={18} /> LinkedIn
              </a>
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
                <Code2 size={18} /> GitHub
              </a>
              <a href={`tel:${siteConfig.phone}`}>
                <Phone size={18} /> {siteConfig.phone}
              </a>
            </div>
          </div>
        </section>
      </div>

      {selectedProject && (
        <div className="project-modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
          <dialog open className="project-modal" aria-labelledby="project-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">
              <X />
            </button>
            <p className="eyebrow">{projectCategoryText(selectedProject)}</p>
            <h2 id="project-title">{selectedProject.title}</h2>
            <p>{selectedProject.description || selectedProject.summary}</p>
            <div className="modal-gallery">
              {selectedProject.images?.map((image, imageIndex) => {
                const src = normalizeImageSrc(image)
                return src ? (
                  <img
                    src={src}
                    alt={`${selectedProject.title} project detail ${imageIndex + 1}`}
                    key={`${selectedProject.id}-detail-${imageIndex}`}
                    referrerPolicy="no-referrer"
                  />
                ) : null
              })}
            </div>
            <div className="tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {selectedProject.githubUrl && (
              <a className="text-link" href={selectedProject.githubUrl} target="_blank" rel="noreferrer">
                Repository <ExternalLink size={15} />
              </a>
            )}
          </dialog>
        </div>
      )}
    </main>
  )
}
