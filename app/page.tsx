'use client'

import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
  Award,
  BookOpen,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react'
import {
  emptyPortfolioData,
  fetchPortfolioData,
  normalizeImageSrc,
  type PortfolioFirestoreData,
  type ProjectRecord,
} from '@/src/data/firestoreData'
import { categories, siteConfig } from '@/src/data/portfolioData'

function ConceptLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="22" fill="#0f172a" stroke="var(--signal)" strokeWidth="4" />
      <text x="24" y="78" fontFamily="ui-monospace, monospace" fontSize="52" fontWeight="900" fill="var(--signal)" letterSpacing="-3">
        S
      </text>
      <text x="56" y="78" fontFamily="ui-monospace, monospace" fontSize="52" fontWeight="900" fill="#f8fafc" letterSpacing="-3">
        M
      </text>
      <circle cx="98" cy="30" r="6" fill="#10b981" />
      <line x1="24" y1="92" x2="96" y2="92" stroke="var(--signal)" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  )
}

export default function Page() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All')
  const [menuOpen, setMenuOpen] = useState(false)
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark')
  const [portfolio, setPortfolio] = useState<PortfolioFirestoreData>(emptyPortfolioData)
  const [loading, setLoading] = useState(true)
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null)
  const [expandedExperience, setExpandedExperience] = useState<string | null>(null)

  useEffect(() => {
    // Check initial dataset-mode or preferred mode
    const currentMode = document.documentElement.dataset.mode === 'light' ? 'light' : 'dark'
    setThemeMode(currentMode)

    fetchPortfolioData()
      .then(setPortfolio)
      .catch(() => setPortfolio(emptyPortfolioData))
      .finally(() => setLoading(false))
  }, [])

  const toggleTheme = () => {
    const nextTheme = themeMode === 'dark' ? 'light' : 'dark'
    setThemeMode(nextTheme)
    document.documentElement.dataset.mode = nextTheme
  }

  const visibleProjects =
    filter === 'All'
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.categories?.includes(filter as Exclude<typeof filter, 'All'>))

  const projectCategoryText = (project: ProjectRecord) =>
    project.categories?.join(' · ') || project.category || 'Hardware Engineering'

  const stripHtml = (value: string) => value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const sanitizeRichText = (value: string) =>
    value.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '').replace(/\s(?:on[a-z]+|style)=(["']).*?\1/gi, '').replace(/javascript:/gi, '')

  return (
    <div className="min-h-screen page-background-grid flex flex-col transition-colors duration-300">
      {/* =========================================================
          STICKY HEADER
          ========================================================= */}
      <header className="sticky top-0 z-40 header-glass transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <a href="#about" className="flex items-center gap-3 no-underline group">
            <ConceptLogo className="w-8 h-8 rounded-xl shadow-sm transition-transform group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-wide text-[var(--foreground)] group-hover:text-[var(--signal)] transition-colors">
                {siteConfig.name.toUpperCase()}
              </span>
              <span className="text-[10px] font-mono text-[var(--signal)] tracking-widest uppercase">
                Biomedical & Embedded
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <a href="#about" className="nav-link">Overview</a>
            <a href="#projects" className="nav-link">
              Projects <sup className="text-[10px] text-[var(--signal)] font-mono">{portfolio.projects.length}</sup>
            </a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#publications" className="nav-link">Publications</a>
            <a href="#achievements" className="nav-link">Achievements</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          {/* Actions & Theme Switcher */}
          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium domain-pill">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-badge"></span>
              {siteConfig.availability}
            </span>

            {/* Dark / Light Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} mode`}
            >
              {themeMode === 'dark' ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} className="text-cyan-700" />}
            </button>

            {/* CV Action */}
            <a
              href={portfolio.cvUrl || siteConfig.links.resume}
              target="_blank"
              rel="noreferrer"
              className="btn-primary hidden sm:inline-flex"
            >
              <Download size={14} /> CV
            </a>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 rounded-lg border border-[var(--line)] text-[var(--foreground)]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-[var(--line)] bg-[var(--paper)] px-4 py-4 space-y-3 shadow-xl">
            <div className="flex flex-col space-y-2">
              <a href="#about" onClick={() => setMenuOpen(false)} className="nav-link py-1">Overview</a>
              <a href="#projects" onClick={() => setMenuOpen(false)} className="nav-link py-1">Projects</a>
              <a href="#experience" onClick={() => setMenuOpen(false)} className="nav-link py-1">Experience</a>
              <a href="#publications" onClick={() => setMenuOpen(false)} className="nav-link py-1">Publications</a>
              <a href="#achievements" onClick={() => setMenuOpen(false)} className="nav-link py-1">Achievements</a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="nav-link py-1">Contact</a>
            </div>
            <div className="pt-2 border-t border-[var(--line)] flex justify-between items-center">
              <a
                href={portfolio.cvUrl || siteConfig.links.resume}
                target="_blank"
                rel="noreferrer"
                className="btn-primary w-full text-center"
              >
                <Download size={14} /> Download CV
              </a>
            </div>
          </div>
        )}
      </header>

      {/* =========================================================
          MAIN SCROLLABLE CONTENT
          ========================================================= */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-24 flex-1">
        
        {/* HERO SECTION */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-2 animate-fade-in-up">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium domain-pill">
              <Sparkles size={13} className="text-[var(--signal)]" />
              <span>University of Moratuwa · Final Semester · CGPA 3.70</span>
            </div>

            <div className="space-y-2">
              <p className="text-base sm:text-lg font-mono font-semibold text-[var(--signal)] flex items-center gap-2">
                <span>Hi, I&apos;m Sahan Madusanka</span>
                <span className="text-xl">👋</span>
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-[var(--foreground)] leading-[1.18]">
                Engineering Hardware at the Intersection of{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-400">
                  Circuits & Human Biology
                </span>.
              </h1>
            </div>

            <p className="text-[var(--ink-soft)] text-sm sm:text-base leading-relaxed max-w-2xl">
              {siteConfig.intro}
            </p>

            {/* Quick Tech Hardware Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="tech-pill">ADS1293 / ADS1299</span>
              <span className="tech-pill">STM32H7 / FreeRTOS</span>
              <span className="tech-pill">Altium / Mixed-Signal</span>
              <span className="tech-pill">Zynq-7000 FPGA</span>
              <span className="tech-pill">HCI & Vibrotactile Feedback</span>
              <span className="tech-pill">LiDAR / Jetson SLAM</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a href="#projects" className="btn-primary">
                Explore Projects <ArrowDownRight size={16} />
              </a>
              <a href="#contact" className="btn-secondary">
                Get in Touch <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Framed Photo Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="hero-portrait-frame w-full max-w-sm group">
              <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[var(--paper)]">
                <img
                  src="/hero-image.jpeg"
                  alt="Sahan Madusanka standing beside a colorful sculpture"
                  className="hero-portrait-img transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-transparent text-white">
                  <p className="text-xs font-bold tracking-wide text-white">{siteConfig.name}</p>
                  <p className="text-[11px] font-mono text-cyan-400">{siteConfig.role}</p>
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-800 text-[10px] text-slate-300 font-mono">
                    <span className="flex items-center gap-1"><MapPin size={11} /> Sri Lanka</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Award size={11} /> ACM CHI '26 Honorable Mention</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* METRICS COUNTER BAR */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-2xl hardware-card">
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)] tracking-tight">3.70</span>
            <span className="block text-xs font-mono font-semibold text-[var(--signal)]">CGPA / Final Semester</span>
            <p className="text-[11px] text-[var(--ink-dim)]">B.Sc. Biomedical Eng, UoM</p>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)] tracking-tight">02</span>
            <span className="block text-xs font-mono font-semibold text-emerald-400">CHI 2026 Publications</span>
            <p className="text-[11px] text-[var(--ink-dim)]">ACM Conference, Barcelona</p>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)] tracking-tight">07+</span>
            <span className="block text-xs font-mono font-semibold text-[var(--signal)]">Hardware Prototypes</span>
            <p className="text-[11px] text-[var(--ink-dim)]">ECG, Multilayer PCB, Robotics</p>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)] tracking-tight">3x</span>
            <span className="block text-xs font-mono font-semibold text-amber-400">University Colors</span>
            <p className="text-[11px] text-[var(--ink-dim)]">Inter-University Champion</p>
          </div>
        </section>

        {/* =========================================================
            FEATURED PROJECTS SECTION
            ========================================================= */}
        <section id="projects" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[var(--line)] pb-4 gap-3">
            <div>
              <span className="text-xs font-mono font-semibold text-[var(--signal)] uppercase tracking-widest flex items-center gap-1.5">
                <Cpu size={14} /> Engineering Portfolio
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight mt-1">
                Featured Projects
              </h2>
            </div>
            <span className="text-xs text-[var(--ink-soft)] font-mono">
              Showing {visibleProjects.length} of {portfolio.projects.length} Systems
            </span>
          </div>

          {/* Filter Bar */}
          <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
            {categories.map((category) => {
              const count =
                category === 'All'
                  ? portfolio.projects.length
                  : portfolio.projects.filter((p) => p.categories?.includes(category as Exclude<typeof category, 'All'>)).length
              return (
                <button
                  key={category}
                  className={`filter-tab ${filter === category ? 'active' : ''}`}
                  onClick={() => setFilter(category)}
                >
                  {category}
                  <sup className="ml-1 opacity-80">{count}</sup>
                </button>
              )
            })}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loading ? (
              <div className="col-span-full py-16 text-center text-sm font-mono text-[var(--ink-soft)]">
                Loading engineering projects…
              </div>
            ) : (
              visibleProjects.map((project, index) => (
                <article
                  key={project.id}
                  className="hardware-card p-6 space-y-4 cursor-pointer group flex flex-col justify-between"
                  onClick={() => setSelectedProject(project)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setSelectedProject(project)
                  }}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="domain-pill">{projectCategoryText(project)}</span>
                      <span className="text-xs font-mono text-[var(--ink-dim)]">0{index + 1}</span>
                    </div>

                    <h3 className="text-xl font-bold text-[var(--foreground)] group-hover:text-[var(--signal)] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs text-[var(--ink-soft)] leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Metrics Row */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 p-2.5 rounded-lg bg-[var(--paper-muted)] border border-[var(--line)] text-xs font-mono">
                        {project.metrics.map((m, mIdx) => (
                          <div key={mIdx}>
                            <span className="text-[var(--ink-dim)] block text-[10px]">{m.label}:</span>
                            <span className="text-[var(--foreground)] font-semibold">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 pt-2 border-t border-[var(--line)]">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tech-pill text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-[var(--signal)] font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Inspect System Specs →
                      </span>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[var(--ink-soft)] hover:text-[var(--foreground)] inline-flex items-center gap-1 font-mono text-[11px]"
                        >
                          <Code2 size={13} /> Repo <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* =========================================================
            EXPERIENCE & TIMELINE SECTION
            ========================================================= */}
        <section id="experience" className="space-y-8">
          <div className="border-b border-[var(--line)] pb-4">
            <span className="text-xs font-mono font-semibold text-[var(--signal)] uppercase tracking-widest flex items-center gap-1.5">
              <Layers size={14} /> Career & Engineering Labs
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight mt-1">
              Work & Research Experience
            </h2>
          </div>

          <div className="space-y-4">
            {loading ? (
              <p className="text-sm font-mono text-[var(--ink-soft)]">Loading experience records…</p>
            ) : (
              portfolio.experience.map((item) => {
                const isExpanded = expandedExperience === item.id
                const plainDetail = stripHtml(item.detail)
                const preview =
                  plainDetail.length > 140 ? `${plainDetail.slice(0, 140).trimEnd()}...` : plainDetail

                return (
                  <article
                    key={item.id}
                    className="hardware-card p-5 sm:p-6 space-y-3 cursor-pointer"
                    onClick={() => setExpandedExperience(isExpanded ? null : item.id)}
                    tabIndex={0}
                    role="button"
                    aria-expanded={isExpanded}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setExpandedExperience(isExpanded ? null : item.id)
                      }
                    }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-[var(--foreground)]">{item.title}</h3>
                          <span className="text-xs text-[var(--signal)]">
                            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[var(--signal)] mt-0.5">{item.place}</p>
                      </div>
                      <span className="text-xs font-mono text-[var(--ink-dim)] px-2.5 py-1 rounded bg-[var(--paper-muted)] border border-[var(--line)] self-start sm:self-auto">
                        {item.period}
                      </span>
                    </div>

                    {isExpanded ? (
                      <div
                        className="text-xs text-[var(--ink-soft)] leading-relaxed pt-2 border-t border-[var(--line)] prose-sm"
                        dangerouslySetInnerHTML={{ __html: sanitizeRichText(item.detail) }}
                      />
                    ) : (
                      <p className="text-xs text-[var(--ink-soft)] leading-relaxed">{preview}</p>
                    )}

                    {/* Expandable Image Gallery */}
                    {isExpanded && item.images && item.images.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                        {item.images.map((img, imgIdx) => {
                          const src = normalizeImageSrc(img)
                          return src ? (
                            <img
                              key={imgIdx}
                              src={src}
                              alt={`${item.title} preview ${imgIdx + 1}`}
                              className="w-full h-32 object-cover rounded-lg border border-[var(--line)]"
                              referrerPolicy="no-referrer"
                            />
                          ) : null
                        })}
                      </div>
                    )}
                  </article>
                )
              })
            )}
          </div>
        </section>

        {/* =========================================================
            PUBLICATIONS & ACHIEVEMENTS
            ========================================================= */}
        <section id="publications" className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Publications */}
          <div className="space-y-6">
            <div className="border-b border-[var(--line)] pb-3">
              <span className="text-xs font-mono font-semibold text-[var(--signal)] uppercase tracking-widest flex items-center gap-1.5">
                <BookOpen size={14} /> Peer-Reviewed Research
              </span>
              <h2 className="text-2xl font-bold text-[var(--foreground)] tracking-tight mt-1">
                Publications
              </h2>
            </div>

            <div className="space-y-4">
              {loading ? (
                <p className="text-sm font-mono text-[var(--ink-soft)]">Loading publications…</p>
              ) : (
                portfolio.publications.map((pub, idx) => (
                  <div key={pub.id} className="hardware-card p-5 space-y-2">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                      Paper 0{idx + 1}
                    </span>
                    <h3 className="text-sm font-bold text-[var(--foreground)] leading-snug">
                      {pub.title}
                    </h3>
                    <p className="text-xs text-[var(--ink-soft)] leading-relaxed">
                      {pub.detail}
                    </p>
                    {pub.href && (
                      <a
                        href={pub.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[var(--signal)] font-medium pt-1 hover:underline"
                      >
                        Read Publication <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Achievements */}
          <div id="achievements" className="space-y-6">
            <div className="border-b border-[var(--line)] pb-3">
              <span className="text-xs font-mono font-semibold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
                <Award size={14} /> Honors & Competitions
              </span>
              <h2 className="text-2xl font-bold text-[var(--foreground)] tracking-tight mt-1">
                Achievements
              </h2>
            </div>

            <div className="space-y-4">
              {loading ? (
                <p className="text-sm font-mono text-[var(--ink-soft)]">Loading achievements…</p>
              ) : (
                portfolio.universityLife.map((item, idx) => (
                  <div key={item.id} className="hardware-card p-5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-dim)]">
                      <span className="font-bold text-[var(--signal)]">0{idx + 1}</span>
                      <span>Award & Campus</span>
                    </div>
                    <h3 className="text-sm font-bold text-[var(--foreground)]">
                      {item.sectionTitle}
                    </h3>
                    <p className="text-xs text-[var(--ink-soft)] leading-relaxed">
                      {item.text}
                    </p>
                    {item.images && item.images.length > 0 && (
                      <div className="flex gap-2 pt-2">
                        {item.images.map((img, imgIdx) => {
                          const src = normalizeImageSrc(img)
                          return src ? (
                            <img
                              key={imgIdx}
                              src={src}
                              alt={item.sectionTitle}
                              className="w-20 h-20 object-cover rounded-md border border-[var(--line)]"
                              referrerPolicy="no-referrer"
                            />
                          ) : null
                        })}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* =========================================================
            CONTACT & CV SECTION
            ========================================================= */}
        <section id="contact" className="hardware-card p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="domain-pill">Initiate Collaboration</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--foreground)] tracking-tight">
              Let&apos;s engineer something remarkable.
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed">
              Available for biomedical instrumentation, wearable sensor research, high-speed PCB layouts, and hardware engineering roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a href={`mailto:${siteConfig.email}`} className="btn-primary">
              <Mail size={15} /> {siteConfig.email}
            </a>
            <a
              href={portfolio.cvUrl || siteConfig.links.resume}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Download size={15} /> Download Full CV (PDF)
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-[var(--line)] text-xs font-mono text-[var(--ink-soft)]">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--signal)] flex items-center gap-1 transition-colors"
            >
              <Code2 size={14} /> LinkedIn
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--signal)] flex items-center gap-1 transition-colors"
            >
              <Code2 size={14} /> GitHub
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="hover:text-[var(--signal)] flex items-center gap-1 transition-colors"
            >
              <Phone size={14} /> {siteConfig.phone}
            </a>
          </div>
        </section>

      </main>

      {/* =========================================================
          SITE FOOTER
          ========================================================= */}
      <footer className="border-t border-[var(--line)] bg-[var(--paper)] py-6 px-6 text-center text-xs font-mono text-[var(--ink-dim)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} Sahan Madusanka. All rights reserved.</span>
          <span className="text-[11px]">B.Sc. (Hons) Biomedical Engineering · University of Moratuwa</span>
        </div>
      </footer>

      {/* =========================================================
          PROJECT DETAIL MODAL
          ========================================================= */}
      {selectedProject && (
        <div className="project-modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div
            className="project-modal-content space-y-6"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
              <div>
                <span className="domain-pill">{projectCategoryText(selectedProject)}</span>
                <h2 className="text-2xl font-bold text-[var(--foreground)] mt-1.5">{selectedProject.title}</h2>
              </div>
              <button
                className="p-1.5 rounded-lg border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--foreground)]"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="text-xs text-[var(--ink-soft)] leading-relaxed space-y-3">
              <p>{selectedProject.description || selectedProject.summary}</p>
            </div>

            {selectedProject.metrics && selectedProject.metrics.length > 0 && (
              <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-[var(--paper-muted)] border border-[var(--line)] text-xs font-mono">
                {selectedProject.metrics.map((m, idx) => (
                  <div key={idx}>
                    <span className="text-[var(--ink-dim)] block text-[10px]">{m.label}</span>
                    <span className="text-[var(--foreground)] font-semibold">{m.value}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Gallery Images */}
            {selectedProject.images && selectedProject.images.length > 0 && (
              <div className="space-y-2">
                <span className="text-[11px] font-mono font-semibold text-[var(--ink-dim)] uppercase">
                  Hardware Documentation
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {selectedProject.images.map((img, idx) => {
                    const src = normalizeImageSrc(img)
                    return src ? (
                      <img
                        key={idx}
                        src={src}
                        alt={`${selectedProject.title} detail ${idx + 1}`}
                        className="w-full h-36 object-cover rounded-lg border border-[var(--line)]"
                        referrerPolicy="no-referrer"
                      />
                    ) : null
                  })}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="tech-pill text-[10px]">
                  {tag}
                </span>
              ))}
            </div>

            {selectedProject.githubUrl && (
              <div className="pt-2 flex justify-end">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <Code2 size={14} /> View Repository <ExternalLink size={14} />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
