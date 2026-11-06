import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Sparkles,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Filter,
} from 'lucide-react'
import { PROJECTS_DATA } from './Projects'
import expenseManager from '../assets/projects/expense-manager.jpg'

const GithubIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
)

/**
 * Dedicated Showcase Image with Multi-Screenshot Switcher
 * Zero hover blur, smooth photo cycling, and fallback safety
 */
function ShowcaseProjectImage({ project, isDark = true }) {
  const [selectedImgIdx, setSelectedImgIdx] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  // Reset to first image when project changes
  useEffect(() => {
    setSelectedImgIdx(0)
  }, [project.id])

  const images = project.images && project.images.length > 0
    ? project.images
    : [{ src: project.image, label: 'Preview' }]

  const safeIdx = Math.min(selectedImgIdx, images.length - 1)
  const activeImg = images[safeIdx] || { src: project.image, label: 'Preview' }
  const hasMultiple = images.length > 1

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full rounded-2xl sm:rounded-3xl border overflow-hidden transition-all duration-300 group ${
        isDark
          ? 'border-white/10 bg-neutral-900/60 shadow-[0_20px_50px_rgba(0,0,0,0.7)]'
          : 'border-slate-200/90 bg-white/80 shadow-[0_15px_40px_rgba(15,23,42,0.08)]'
      }`}
    >
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-black/40">
        {/* Screenshot Image */}
        <motion.img
          key={`${project.id}-${safeIdx}-${activeImg.src}`}
          src={activeImg.src}
          alt={`${project.title} - ${activeImg.label}`}
          onError={(e) => {
            if (project.id === 'expense-flow' && e.currentTarget.src !== expenseManager) {
              e.currentTarget.src = expenseManager
            }
          }}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Ambient Dark Scrim (Bottom Vignette) */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
            isDark
              ? 'bg-gradient-to-t from-black/80 via-black/20 to-transparent'
              : 'bg-gradient-to-t from-slate-900/40 via-transparent to-transparent'
          }`}
        />

        {/* Crisp hover scrim WITHOUT ANY BLUR */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
            isHovered ? 'opacity-100 bg-black/15' : 'opacity-0'
          }`}
        />

        {/* Corner Stamp */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-[calc(100%-1.5rem)]">
          <span
            className={`px-2.5 xs:px-3 py-1 xs:py-1.5 rounded-full border backdrop-blur-xl text-[10px] xs:text-[11px] font-mono tracking-wider ${
              isDark
                ? 'border-white/15 bg-black/75 text-neutral-200'
                : 'border-slate-200/90 bg-white/90 text-slate-900 shadow-sm'
            }`}
          >
            {project.number} · {project.title} · {activeImg.label}
          </span>
          {project.inProgress && (
            <span className="px-2.5 xs:px-3 py-1 xs:py-1.5 rounded-full border backdrop-blur-xl text-[10px] xs:text-[11px] font-mono tracking-wider border-amber-400/50 bg-black/80 text-amber-300 flex items-center gap-1.5 shadow-[0_0_15px_rgba(251,191,36,0.25)]">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              In Active Dev
            </span>
          )}
        </div>

        {/* Multi-Screenshot Gallery Switcher Pill (Bottom Center) */}
        {hasMultiple && (
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 p-1 rounded-full border backdrop-blur-xl transition-all duration-300 bg-black/85 border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setSelectedImgIdx(idx)
                }}
                className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono tracking-wider transition-all duration-200 cursor-pointer ${
                  safeIdx === idx
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-neutral-400 hover:text-white hover:bg-white/10'
                }`}
                aria-label={`View screenshot ${idx + 1}: ${img.label}`}
              >
                <span>{img.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Desktop Left/Right Navigation Chevrons on Hover */}
        {hasMultiple && isHovered && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setSelectedImgIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1))
              }}
              className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 hover:bg-white hover:text-black text-white border border-white/20 items-center justify-center transition-all duration-200 shadow-xl cursor-pointer"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setSelectedImgIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1))
              }}
              className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 hover:bg-white hover:text-black text-white border border-white/20 items-center justify-center transition-all duration-200 shadow-xl cursor-pointer"
              aria-label="Next screenshot"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  )
}

/**
 * Dedicated ProjectsPage Component
 * Full showcase of all engineering projects, architecture case studies, and repositories
 */
export default function ProjectsPage({ isDark = true, onNavigate, onOpenContact }) {
  const shouldReduceMotion = useReducedMotion()
  const [filter, setFilter] = useState('all') // 'all' | 'fullstack' | 'ai'

  // Scroll to top on page mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (filter === 'all') return true
    if (filter === 'fullstack') return p.category === 'fullstack'
    if (filter === 'ai') return p.category === 'ai' || p.inProgress
    return true
  })

  return (
    <div className="relative min-h-screen pt-24 sm:pt-28 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Ambience Elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {isDark ? (
          <>
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[500px] rounded-full blur-[110px] bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.06)_0%,_rgba(255,255,255,0.01)_35%,_transparent_70%)]" />
            <div className="absolute top-3/4 right-0 w-[500px] h-[400px] rounded-full blur-[120px] bg-emerald-500/5" />
          </>
        ) : (
          <>
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[500px] rounded-full blur-[110px] bg-[radial-gradient(circle_at_center,_rgba(224,242,254,0.35)_0%,_rgba(241,245,249,0.3)_35%,_transparent_70%)]" />
          </>
        )}
      </div>

      {/* Top Header & Breadcrumb */}
      <div className="relative z-10 space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => onNavigate && onNavigate('/')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer ${
              isDark
                ? 'border-white/10 bg-neutral-900/80 hover:bg-white hover:text-black hover:border-white text-neutral-300 shadow-sm'
                : 'border-slate-200/90 bg-white/90 hover:bg-slate-900 hover:text-white hover:border-slate-900 text-slate-700 shadow-sm'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          {/* Status Badge */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span
              className={`text-[11px] font-mono uppercase tracking-widest ${
                isDark ? 'text-neutral-400' : 'text-slate-500'
              }`}
            >
              Curated Showcase · 3 Works
            </span>
          </div>
        </div>

        {/* Page Title & Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <span
              className={`text-xs font-mono tracking-widest uppercase ${
                isDark ? 'text-neutral-500' : 'text-slate-400'
              }`}
            >
              [ 03 / ARCHIVE & CASE STUDIES ]
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1]">
            Featured Projects{' '}
            <span className="italic font-normal block sm:inline text-neutral-400 dark:text-neutral-400 text-slate-500">
              & Engineering Case Studies
            </span>
          </h1>

          <p
            className={`text-sm sm:text-base max-w-2xl font-light leading-relaxed ${
              isDark ? 'text-neutral-400' : 'text-slate-600'
            }`}
          >
            A curated showcase of production-grade full-stack applications, curated e-commerce platforms,
            and intelligent digital systems built with modern web architecture, robust backend APIs, and refined user experience.
          </p>
        </motion.div>

        {/* Category Filters Bar */}
        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-b pb-6 border-white/10 dark:border-white/10 border-slate-200/80">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {[
              { id: 'all', label: 'All Projects (3)' },
              { id: 'fullstack', label: 'Full-Stack MERN / Next.js (2)' },
              { id: 'ai', label: 'AI & Systems (1)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-200 cursor-pointer ${
                  filter === tab.id
                    ? isDark
                      ? 'bg-white text-black font-semibold shadow-md'
                      : 'bg-slate-900 text-white font-semibold shadow-md'
                    : isDark
                    ? 'text-neutral-400 hover:text-white hover:bg-white/10'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className={`hidden md:flex items-center gap-2 text-xs font-mono tracking-wider ${
              isDark ? 'text-neutral-400' : 'text-slate-500'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Multi-Screenshot Previews Enabled</span>
          </div>
        </div>
      </div>

      {/* Projects Deep Showcase List */}
      <div className="relative z-10 mt-12 sm:mt-16 space-y-16 sm:space-y-24">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`p-6 sm:p-8 lg:p-10 rounded-3xl border transition-all duration-300 ${
              isDark
                ? 'border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.6)]'
                : 'border-slate-200/90 bg-white/70 backdrop-blur-xl shadow-[0_20px_50px_-10px_rgba(15,23,42,0.08)]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Deep Information & Architectural Breakdown */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Category & Status Eyebrow */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-xs font-mono uppercase tracking-widest ${
                        isDark ? 'text-neutral-400' : 'text-slate-500'
                      }`}
                    >
                      Project {project.number}
                    </span>
                    <span className="text-neutral-600 dark:text-neutral-600">·</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${
                        project.inProgress
                          ? 'border-amber-400/40 text-amber-300 bg-amber-400/10'
                          : 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                      }`}
                    >
                      {project.status || (project.inProgress ? 'In Progress' : 'Live Production')}
                    </span>
                    {project.categoryLabel && (
                      <span
                        className={`text-[11px] font-mono tracking-wider ${
                          isDark ? 'text-neutral-500' : 'text-slate-400'
                        }`}
                      >
                        {project.categoryLabel}
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight text-white dark:text-white text-slate-900">
                      {project.title}
                    </h2>
                    <p
                      className={`mt-1 font-mono text-xs uppercase tracking-wider font-medium ${
                        isDark ? 'text-neutral-400' : 'text-slate-600'
                      }`}
                    >
                      {project.tagline}
                    </p>
                  </div>

                  {/* Core Description */}
                  <p
                    className={`text-xs sm:text-sm font-light leading-relaxed ${
                      isDark ? 'text-neutral-300' : 'text-slate-700'
                    }`}
                  >
                    {project.description}
                  </p>

                  {/* Key Architecture & Engineering Highlights */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="space-y-2.5 pt-2">
                      <span
                        className={`text-[11px] font-mono uppercase tracking-wider font-semibold block ${
                          isDark ? 'text-neutral-400' : 'text-slate-600'
                        }`}
                      >
                        Architectural Highlights:
                      </span>
                      <ul className="space-y-2">
                        {project.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5 text-xs font-light">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                            <span className={isDark ? 'text-neutral-300' : 'text-slate-700'}>
                              {highlight}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech Stack Pills */}
                  <div className="pt-2">
                    <span
                      className={`text-[11px] font-mono uppercase tracking-wider font-semibold block mb-2 ${
                        isDark ? 'text-neutral-400' : 'text-slate-600'
                      }`}
                    >
                      Technologies & Libraries:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono tracking-wider border transition-colors duration-200 ${
                            isDark
                              ? 'border-white/10 bg-white/5 text-neutral-300 hover:border-white/25 hover:text-white'
                              : 'border-slate-200 bg-slate-100/80 text-slate-800 hover:border-slate-300 hover:text-slate-950'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Links & Repo Buttons */}
                <div className="pt-4 border-t border-white/10 dark:border-white/10 border-slate-200/80 flex flex-wrap items-center gap-3">
                  {project.inProgress ? (
                    <span
                      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold cursor-default border ${
                        isDark
                          ? 'border-amber-400/40 bg-black/60 text-amber-300'
                          : 'border-amber-400/60 bg-amber-50 text-amber-800'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                      In Active Development
                    </span>
                  ) : (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold active:scale-95 transition-all duration-300 group ${
                        isDark
                          ? 'bg-white text-black hover:bg-neutral-200 shadow-[0_0_25px_rgba(255,255,255,0.7)]'
                          : 'bg-slate-900 text-white hover:bg-slate-800 shadow-[0_8px_20px_rgba(15,23,42,0.25)]'
                      }`}
                    >
                      <span>Live Storefront / App</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  )}

                  {/* GitHub Frontend / Client Repository */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium active:scale-95 transition-all duration-300 group ${
                      isDark
                        ? 'bg-neutral-900/80 text-neutral-200 border border-neutral-700 hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                        : 'bg-white/90 text-slate-800 border border-slate-200 hover:bg-white hover:border-slate-400 hover:text-slate-950 shadow-sm'
                    }`}
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>{project.githubBackend ? 'Frontend Repo' : 'GitHub'}</span>
                  </a>

                  {/* Secondary Backend Repo if available */}
                  {project.githubBackend && (
                    <a
                      href={project.githubBackend}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium active:scale-95 transition-all duration-300 group ${
                        isDark
                          ? 'bg-neutral-900/80 text-neutral-200 border border-neutral-700 hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                          : 'bg-white/90 text-slate-800 border border-slate-200 hover:bg-white hover:border-slate-400 hover:text-slate-950 shadow-sm'
                      }`}
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Backend API</span>
                    </a>
                  )}

                  {/* Live Backend API Link if available */}
                  {project.liveBackend && (
                    <a
                      href={project.liveBackend}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono tracking-wider active:scale-95 transition-all duration-300 text-neutral-400 hover:text-white`}
                    >
                      <span>API Live Endpoint ↗</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Multi-Screenshot Showcase Image (Zero Hover Blur) */}
              <div className="lg:col-span-7 w-full">
                <ShowcaseProjectImage project={project} isDark={isDark} />
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom Contact / Collaboration Callout */}
      <div className="relative z-10 mt-20 sm:mt-28 p-8 sm:p-12 rounded-3xl border text-center space-y-6 backdrop-blur-2xl border-white/10 dark:border-white/10 border-slate-200/80 bg-neutral-900/50 dark:bg-neutral-900/50 bg-white/80">
        <div className="flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span
            className={`text-xs font-mono uppercase tracking-widest ${
              isDark ? 'text-neutral-400' : 'text-slate-500'
            }`}
          >
            Open for Engineering Roles & Collaborations
          </span>
        </div>

        <h3 className="font-serif text-2xl sm:text-4xl font-light tracking-tight max-w-xl mx-auto">
          Have an ambitious project or want to inspect the source code?
        </h3>

        <p
          className={`text-xs sm:text-sm max-w-lg mx-auto font-light leading-relaxed ${
            isDark ? 'text-neutral-400' : 'text-slate-600'
          }`}
        >
          I specialize in architecting fast, scalable full-stack applications with React, Next.js, Node.js, and modern cloud infrastructure.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onOpenContact}
            className={`px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer active:scale-95 shadow-xl ${
              isDark
                ? 'bg-white text-black hover:bg-neutral-200 shadow-[0_0_30px_rgba(255,255,255,0.5)]'
                : 'bg-slate-900 text-white hover:bg-slate-800 shadow-[0_8px_25px_rgba(15,23,42,0.25)]'
            }`}
          >
            Get in Touch
          </button>

          <button
            onClick={() => onNavigate && onNavigate('/')}
            className={`px-6 py-3 rounded-full text-xs sm:text-sm font-mono tracking-wider border transition-all duration-300 cursor-pointer active:scale-95 ${
              isDark
                ? 'border-white/15 bg-neutral-900/80 hover:bg-white hover:text-black hover:border-white text-neutral-300'
                : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-800'
            }`}
          >
            ← Return to Overview
          </button>
        </div>
      </div>
    </div>
  )
}

