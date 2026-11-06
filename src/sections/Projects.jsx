import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'

// Direct asset imports to guarantee Vite resolves, bundles, and serves every image reliably
import eloraAtelier from '../assets/projects/elora-atelier.jpg'
import eloraHero from '../assets/projects/elora-hero.jpg'
import eloraLookbook from '../assets/projects/elora-lookbook.jpg'
import eloraCart from '../assets/projects/elora-cart.png'
import eloraReceipt from '../assets/projects/elora-receipt.png'

import expenseLanding from '../assets/projects/expense-landing.png'
import expenseDashboard from '../assets/projects/expense-dashboard.png'
import expenseAdd from '../assets/projects/expense-add.png'
import expenseManager from '../assets/projects/expense-manager.jpg'

import worldforgeAi from '../assets/projects/worldforge-ai.jpg'

const GithubIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
)

// Featured Projects Data with directly imported image assets
export const PROJECTS_DATA = [
  {
    number: '01',
    id: 'elora-atelier',
    title: 'ELORA Atelier',
    tagline: 'Editorial E-Commerce & Scrapbook Marketplace',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Cloud',
    status: 'Live Production',
    description:
      'A full-stack high-fashion editorial marketplace featuring role-based product curation, Cloudinary media processing, persistent Redux cart management, simulated POS thermal receipt generation, and a scrapbook-inspired editorial UI.',
    technologies: ['React 19', 'Redux Toolkit', 'Node.js', 'Express 5', 'MongoDB', 'Tailwind CSS', 'Cloudinary', 'JWT Auth'],
    image: eloraAtelier,
    images: [
      { src: eloraHero, label: 'Editorial' },
      { src: eloraLookbook, label: 'Lookbook' },
      { src: eloraCart, label: 'Shopping Bag' },
      { src: eloraReceipt, label: 'POS Receipt' },
    ],
    github: 'https://github.com/hypmax03/ecommerceReact',
    githubBackend: 'https://github.com/hypmax03/ecommerceBK',
    live: 'https://elora-theta.vercel.app/',
    liveBackend: 'https://ecommercebk-1.onrender.com',
    featuredMetrics: 'Role-Based Curation · POS Receipt Simulator · Cloudinary CDN',
    highlights: [
      'Dual-Role Moderation & Admin Curation Pipeline separating contributor submissions from public live listings',
      'Persistent Redux Cart with LocalStorage sync, promo discount validation, and reactive shopping bag drawer',
      'Interactive POS Thermal Receipt Simulator with realistic print mechanics and docket clipboard tracking',
      'Cloudinary REST API & Multer multi-file cloud image processing pipeline',
    ],
  },
  {
    number: '02',
    id: 'expense-flow',
    title: 'Expense Flow',
    tagline: 'Personal Finance & Budget Intelligence',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Finance',
    status: 'Live Production',
    description:
      'A full-stack expense management application for tracking income, expenses and personal finances with structured analytics, category breakdowns, and real-time transaction synchronization.',
    technologies: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'RESTful API'],
    image: expenseLanding,
    images: [
      { src: expenseLanding, label: 'Landing' },
      { src: expenseDashboard, label: 'Dashboard' },
      { src: expenseAdd, label: 'Add Expense' },
    ],
    github: 'https://github.com/hypmax03/ExpenseManager.git',
    live: 'https://expenseflow-ten-rho.vercel.app/',
    featuredMetrics: 'Real-time Analytics · JWT Auth · Spend Forecasting',
    highlights: [
      'Comprehensive Category Spend Intelligence with structured analytics and monthly summaries',
      'Rapid Expense Logging with quick additions (+$10, +$50, +$100) and instant memo categorization',
      'Private & Honest Finance Tracker with zero telemetry, zero trackers, and fast indexed search',
      'Full-stack Next.js and MongoDB database synchronization with responsive dark-mode dashboard',
    ],
  },
  {
    number: '03',
    id: 'worldforge-ai',
    title: 'WorldForge AI',
    tagline: 'Generative Worldbuilding Studio',
    category: 'ai',
    categoryLabel: 'AI & Creative Systems',
    status: 'In Progress',
    inProgress: true,
    description:
      'An AI-powered world-building experience designed to generate and organize creative ideas, procedural continent maps, and interconnected lore nodes into an immersive digital environment. Currently under active development.',
    technologies: ['React', 'Next.js', 'Node.js', 'AI APIs', 'Tailwind CSS', 'Canvas API'],
    image: worldforgeAi,
    images: [
      { src: worldforgeAi, label: 'Studio' },
    ],
    github: 'https://github.com/hypmax03',
    live: 'https://worldforge.ai',
    featuredMetrics: 'In Progress · Procedural Maps · Lore Graphs',
    highlights: [
      'Interactive Canvas for Procedural Continent Topography and dynamic map generation',
      'Graph-Based Knowledge Nodes connecting characters, factions, artifacts, and historical lore',
      'AI-Assisted Idea Synthesis converting creative prompts into structured world dossiers',
    ],
  },
]

/**
 * ProjectsHeader Component
 * Clean editorial header with animated reveal on viewport enter
 */
function ProjectsHeader({ isDark, shouldReduceMotion, onNavigate }) {
  const headerRef = useRef(null)
  const isInView = useInView(headerRef, { once: true, amount: 0.3 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  }

  const childVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20, filter: shouldReduceMotion ? 'none' : 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <motion.div
      ref={headerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 border-b transition-colors duration-300 ${
        isDark ? 'border-white/[0.08]' : 'border-slate-200'
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`text-xs font-mono tracking-widest uppercase ${
                isDark ? 'text-neutral-500' : 'text-slate-400'
              }`}
            >
              [ 03 / FEATURED WORK ]
            </span>
          </div>
          <motion.h2
            variants={childVariants}
            className={`text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-serif dm-serif-display uppercase tracking-tight leading-none select-none transition-all duration-300 ${
              isDark
                ? 'text-[#F4F4F6]/95 drop-shadow-[0_15px_45px_rgba(0,0,0,0.95)] hover:text-white hover:drop-shadow-[0_0_35px_rgba(255,255,255,0.7)]'
                : 'text-slate-900 drop-shadow-[0_12px_30px_rgba(255,255,255,0.95)] hover:text-slate-950'
            }`}
          >
            Things I've built.
          </motion.h2>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row md:items-end gap-4">
          <motion.p
            variants={childVariants}
            className={`max-w-md text-sm sm:text-base leading-relaxed font-sans transition-colors duration-300 ${
              isDark ? 'text-neutral-400' : 'text-slate-600'
            }`}
          >
            A curated collection of full-stack products, web applications, and interactive digital experiences.
          </motion.p>

          {onNavigate && (
            <motion.button
              variants={childVariants}
              onClick={() => onNavigate('/projects')}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer active:scale-95 group ${
                isDark
                  ? 'border-white/15 bg-neutral-900/80 hover:bg-white hover:text-black hover:border-white text-neutral-300 shadow-sm'
                  : 'border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 text-slate-800 shadow-sm'
              }`}
            >
              <span>See All Projects (3)</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Interactive Project Image with 3D Tilt, Screenshot Switcher & Hover Actions
 */
function ProjectImage({ project, isDark, shouldReduceMotion }) {
  const containerRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [selectedImgIdx, setSelectedImgIdx] = useState(0)

  // Reset selected image when project changes
  useEffect(() => {
    setSelectedImgIdx(0)
  }, [project.id])

  const hasMultipleImages = Array.isArray(project.images) && project.images.length > 1
  const safeImgIdx = hasMultipleImages && selectedImgIdx >= 0 && selectedImgIdx < project.images.length
    ? selectedImgIdx
    : 0
  const activeImage = hasMultipleImages && project.images[safeImgIdx]
    ? project.images[safeImgIdx]
    : { src: project.image, label: '' }

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Subtle 3D tilt angles (-4 deg to +4 deg)
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 4
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 4

    setRotate({ x: rotateX, y: rotateY })
    setCursorPos({ x, y })
  }

  const handleMouseEnter = () => setIsHovered(true)
  const handleMouseLeave = () => {
    setIsHovered(false)
    setRotate({ x: 0, y: 0 })
  }

  return (
    <a
      href={project.inProgress ? undefined : project.live}
      target={project.inProgress ? undefined : '_blank'}
      rel={project.inProgress ? undefined : 'noreferrer'}
      onClick={(e) => {
        if (project.inProgress) e.preventDefault()
      }}
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative block w-full rounded-2xl sm:rounded-3xl overflow-hidden border ${
        project.inProgress ? 'cursor-default' : 'cursor-pointer'
      } outline-none select-none transition-all duration-500 ${
        isDark
          ? 'border-white/10 bg-neutral-950 shadow-[0_20px_60px_rgba(0,0,0,0.85)] hover:border-white/30'
          : 'border-slate-200/90 bg-white shadow-[0_20px_50px_-10px_rgba(15,23,42,0.1),0_4px_12px_rgba(15,23,42,0.03)] hover:border-slate-300 hover:shadow-[0_25px_60px_-10px_rgba(15,23,42,0.15)]'
      }`}
      style={{ perspective: 1000 }}
      aria-label={project.inProgress ? `${project.title} - In Progress` : `Open live preview of ${project.title}`}
    >
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                rotateX: rotate.x,
                rotateY: rotate.y,
                scale: isHovered ? 1.015 : 1,
              }
        }
        transition={{
          type: 'spring',
          stiffness: 320,
          damping: 24,
          mass: 0.8,
        }}
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden"
      >
        {/* Rendered Image (Direct imported asset for 100% reliable rendering) */}
        <motion.img
          key={`${project.id}-${safeImgIdx}-${activeImage.src}`}
          src={activeImage.src}
          alt={`Preview of ${project.title} ${activeImage.label ? `(${activeImage.label})` : ''}`}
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

        {/* Ambient Dark Vignette & Frame */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
            isDark
              ? 'bg-gradient-to-t from-black/80 via-black/20 to-transparent'
              : 'bg-gradient-to-t from-slate-900/40 via-transparent to-transparent'
          }`}
        />

        {/* Frame Border */}
        <div className="absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-inset ring-white/10 pointer-events-none" />

        {/* Corner Stamp */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-[calc(100%-1.5rem)]">
          <span
            className={`px-2.5 xs:px-3 py-1 xs:py-1.5 rounded-full border backdrop-blur-xl text-[10px] xs:text-[11px] font-mono tracking-wider transition-all duration-300 ${
              isDark
                ? 'border-white/15 bg-black/75 text-neutral-200'
                : 'border-slate-200/90 bg-white/90 text-slate-900 shadow-sm'
            }`}
          >
            {project.number} · {project.title}
            {activeImage.label ? ` · ${activeImage.label}` : ''}
          </span>
          {project.inProgress && (
            <span className="px-2.5 xs:px-3 py-1 xs:py-1.5 rounded-full border backdrop-blur-xl text-[10px] xs:text-[11px] font-mono tracking-wider border-amber-400/50 bg-black/80 text-amber-300 flex items-center gap-1.5 shadow-[0_0_15px_rgba(251,191,36,0.25)]">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              In Progress
            </span>
          )}
        </div>

        {/* Multi-Screenshot Gallery Switcher Pill (Bottom Center) */}
        {hasMultipleImages && (
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 p-1 rounded-full border backdrop-blur-xl transition-all duration-300 bg-black/85 border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            {project.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setSelectedImgIdx(idx)
                }}
                className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono tracking-wider transition-all duration-200 cursor-pointer ${
                  safeImgIdx === idx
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

        {/* Screenshot Left/Right Chevrons (Desktop on Hover) */}
        {hasMultipleImages && isHovered && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setSelectedImgIdx((prev) => (prev === 0 ? project.images.length - 1 : prev - 1))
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
                setSelectedImgIdx((prev) => (prev === project.images.length - 1 ? 0 : prev + 1))
              }}
              className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/80 hover:bg-white hover:text-black text-white border border-white/20 items-center justify-center transition-all duration-200 shadow-xl cursor-pointer"
              aria-label="Next screenshot"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Hover Center Badge (No blur over project image on hover) */}
        <div
          className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
            isHovered ? 'opacity-100 bg-black/15' : 'opacity-0'
          }`}
        >
          <div
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full border text-xs font-mono uppercase tracking-wider font-semibold shadow-2xl transition-all duration-300 ${
              project.inProgress
                ? 'bg-amber-400 text-black border-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.6)]'
                : isDark
                ? 'bg-white text-black border-white shadow-[0_0_25px_rgba(255,255,255,0.8)]'
                : 'bg-slate-900 text-white border-white/40 shadow-[0_8px_25px_rgba(15,23,42,0.4)]'
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  project.inProgress ? 'bg-black' : isDark ? 'bg-black' : 'bg-white'
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  project.inProgress ? 'bg-black' : isDark ? 'bg-black' : 'bg-white'
                }`}
              />
            </span>
            <span>{project.inProgress ? 'IN PROGRESS (WIP)' : 'VIEW PROJECT'}</span>
            {!project.inProgress && (
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </div>
        </div>

        {/* Floating Custom Cursor Pill (Desktop Only) */}
        {isHovered && !shouldReduceMotion && (
          <motion.div
            className={`hidden md:flex pointer-events-none absolute z-30 items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold tracking-wider uppercase transition-colors ${
              isDark
                ? 'bg-white text-black shadow-[0_0_25px_rgba(255,255,255,0.8)]'
                : 'bg-slate-900 text-white shadow-[0_8px_20px_rgba(15,23,42,0.4)]'
            }`}
            style={{
              left: cursorPos.x + 16,
              top: cursorPos.y + 16,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
          >
            <span>Live</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.div>
        )}
      </motion.div>
    </a>
  )
}

/**
 * Main Projects Carousel Section Component
 */
export default function Projects({ isDark = true, onNavigate }) {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [direction, setDirection] = useState(0) // -1 for prev, +1 for next
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)

  const activeProject = PROJECTS_DATA[activeProjectIndex] || PROJECTS_DATA[0]

  const paginate = (newIndex) => {
    setDirection(newIndex > activeProjectIndex ? 1 : -1)
    setActiveProjectIndex(newIndex)
  }

  const handlePrev = () => {
    setDirection(-1)
    setActiveProjectIndex((prev) => (prev === 0 ? PROJECTS_DATA.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setDirection(1)
    setActiveProjectIndex((prev) => (prev === PROJECTS_DATA.length - 1 ? 0 : prev + 1))
  }

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Slide transition animation variants for horizontal carousel
  const slideVariants = {
    enter: (dir) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? 120 : -120,
      opacity: 0,
      filter: shouldReduceMotion ? 'none' : 'blur(6px)',
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        x: { type: 'spring', stiffness: 320, damping: 28 },
        opacity: { duration: 0.35 },
        filter: { duration: 0.35 },
      },
    },
    exit: (dir) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? -120 : 120,
      opacity: 0,
      filter: shouldReduceMotion ? 'none' : 'blur(6px)',
      transition: {
        x: { type: 'spring', stiffness: 320, damping: 28 },
        opacity: { duration: 0.25 },
        filter: { duration: 0.25 },
      },
    }),
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative w-full transition-colors duration-500 overflow-hidden ${
        isDark ? 'bg-black text-[#F4F4F6]' : 'bg-[#F8FAFC] text-slate-900'
      }`}
    >
      {/* Studio Ambient Background Lighting */}
      <div className="absolute inset-0 pointer-events-none -z-10 select-none overflow-hidden">
        {isDark ? (
          <>
            <div className="absolute top-0 inset-x-0 h-[480px] bg-[radial-gradient(ellipse_at_50%_0%,_rgba(255,255,255,0.06)_0%,_transparent_65%)]" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] sm:w-[1100px] h-[550px] rounded-full blur-[90px] bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08)_0%,_rgba(255,255,255,0.02)_35%,_transparent_70%)]" />
          </>
        ) : (
          <>
            <div className="absolute top-0 inset-x-0 h-[500px] bg-[radial-gradient(ellipse_at_50%_0%,_rgba(255,255,255,0.85)_0%,_rgba(248,250,252,0.3)_50%,_transparent_70%)]" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] sm:w-[1100px] h-[550px] rounded-full blur-[95px] bg-[radial-gradient(circle_at_center,_rgba(224,242,254,0.35)_0%,_rgba(241,245,249,0.3)_35%,_transparent_70%)]" />
          </>
        )}
        <div className="absolute inset-0 bg-grain opacity-[0.02]" />
      </div>

      {/* Editorial Section Header */}
      <ProjectsHeader isDark={isDark} shouldReduceMotion={shouldReduceMotion} onNavigate={onNavigate} />

      {/* Sideways Carousel Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16">
        {/* Top Controls Bar: Project Selector Tabs + Carousel Next/Prev Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-12">
          {/* Project Selector Tabs */}
          <div className="flex items-center gap-1.5 xs:gap-2 overflow-x-auto no-scrollbar py-1">
            {PROJECTS_DATA.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => paginate(idx)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 outline-none cursor-pointer select-none whitespace-nowrap ${
                  activeProjectIndex === idx
                    ? isDark
                      ? 'bg-white text-black font-semibold shadow-[0_0_20px_rgba(255,255,255,0.5)]'
                      : 'bg-slate-900 text-white font-semibold shadow-[0_4px_16px_rgba(15,23,42,0.25)]'
                    : isDark
                    ? 'text-neutral-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10'
                    : 'text-slate-600 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                <span>{p.number} · {p.title}</span>
                {p.inProgress && (
                  <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                )}
              </button>
            ))}
          </div>

          {/* Carousel Next / Prev Controls */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <span className={`text-xs font-mono tracking-wider select-none ${isDark ? 'text-neutral-500' : 'text-slate-400'}`}>
              0{activeProjectIndex + 1} / 0{PROJECTS_DATA.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer ${
                  isDark
                    ? 'border-white/15 bg-white/[0.04] text-neutral-200 hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.5)]'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 shadow-sm'
                }`}
                aria-label="Previous project slide"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={handleNext}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer ${
                  isDark
                    ? 'border-white/15 bg-white/[0.04] text-neutral-200 hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.5)]'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 shadow-sm'
                }`}
                aria-label="Next project slide"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Slide Track */}
        <div className="relative min-h-[500px] overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeProject.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag={shouldReduceMotion ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(e, { offset }) => {
                if (offset.x < -60) handleNext()
                else if (offset.x > 60) handlePrev()
              }}
              className={`w-full rounded-3xl p-6 sm:p-10 lg:p-12 border transition-all duration-300 ${
                isDark
                  ? 'border-white/10 bg-neutral-900/40 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.6)]'
                  : 'border-slate-200/90 bg-white/70 backdrop-blur-xl shadow-[0_20px_50px_-10px_rgba(15,23,42,0.08)]'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Left Column: Narrative Dossier */}
                <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1">
                  {/* Eyebrow Number & Tagline */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
                    <span
                      className={`text-2xl sm:text-3xl font-mono tracking-tight font-medium ${
                        isDark ? 'text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]' : 'text-slate-900 font-bold'
                      }`}
                    >
                      {activeProject.number}
                    </span>
                    <span className={`h-px w-8 ${isDark ? 'bg-white/40' : 'bg-slate-400'}`} />
                    <span
                      className={`text-xs font-mono uppercase tracking-widest ${
                        isDark ? 'text-neutral-300' : 'text-slate-700'
                      }`}
                    >
                      {activeProject.tagline}
                    </span>
                    {activeProject.inProgress && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase border border-amber-400/40 bg-amber-400/10 text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.15)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                        In Progress
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <h3
                    className={`text-3xl xs:text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-serif dm-serif-display uppercase tracking-tight leading-none mb-4 sm:mb-5 transition-all duration-300 ${
                      isDark ? 'text-[#F4F4F6] drop-shadow-[0_15px_35px_rgba(0,0,0,0.95)]' : 'text-slate-900'
                    }`}
                  >
                    {activeProject.title}
                  </h3>

                  {/* Project Description */}
                  <p
                    className={`text-sm sm:text-base leading-relaxed mb-6 font-sans transition-colors duration-300 ${
                      isDark ? 'text-neutral-400' : 'text-slate-600'
                    }`}
                  >
                    {activeProject.description}
                  </p>

                  {/* Tech Stack Tags with slash separators */}
                  <div
                    className={`mb-6 pt-4 border-t transition-colors duration-300 ${
                      isDark ? 'border-white/[0.08]' : 'border-slate-300/80'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs sm:text-sm font-mono tracking-wide">
                      {activeProject.technologies.map((tech, idx) => (
                        <React.Fragment key={tech}>
                          <span
                            className={`transition-all duration-200 cursor-default ${
                              isDark
                                ? 'text-neutral-300 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]'
                                : 'text-slate-700 hover:text-slate-950'
                            }`}
                          >
                            {tech}
                          </span>
                          {idx < activeProject.technologies.length - 1 && (
                            <span className={isDark ? 'text-neutral-600 select-none' : 'text-slate-400 select-none'}>
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center flex-wrap gap-3 pt-2">
                    {activeProject.inProgress ? (
                      <div
                        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold cursor-default border backdrop-blur-xl ${
                          isDark
                            ? 'bg-amber-400/10 text-amber-300 border-amber-400/30 shadow-[0_0_20px_rgba(251,191,36,0.15)]'
                            : 'bg-amber-50 text-amber-900 border-amber-300 shadow-sm'
                        }`}
                      >
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                        </span>
                        <span>In Progress · Coming Soon</span>
                      </div>
                    ) : (
                      <a
                        href={activeProject.live}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold active:scale-95 transition-all duration-300 group ${
                          isDark
                            ? 'bg-white text-black border border-white hover:bg-black hover:text-white hover:border-white hover:shadow-[0_0_25px_rgba(255,255,255,0.6)]'
                            : 'bg-slate-900 text-white border border-slate-900 shadow-[0_8px_20px_rgba(15,23,42,0.22)] hover:bg-slate-800 hover:shadow-[0_12px_28px_rgba(15,23,42,0.3)]'
                        }`}
                        aria-label={`${activeProject.title} Live Demo (opens in new tab)`}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}

                    {/* Primary GitHub link */}
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-4.5 py-2.5 rounded-full text-xs font-medium active:scale-95 transition-all duration-300 group ${
                        isDark
                          ? 'bg-neutral-900/80 text-neutral-200 border border-neutral-700 hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]'
                          : 'bg-white/85 text-slate-800 border border-slate-200/90 shadow-[0_4px_16px_-2px_rgba(15,23,42,0.05)] hover:bg-white hover:border-slate-300 hover:text-slate-950 hover:shadow-[0_8px_24px_rgba(15,23,42,0.1)]'
                      }`}
                      aria-label={`${activeProject.title} GitHub repository (opens in new tab)`}
                    >
                      <GithubIcon className="w-3.5 h-3.5 transition-colors duration-300" />
                      <span>{activeProject.githubBackend ? 'Frontend' : 'GitHub'}</span>
                    </a>

                    {/* Secondary Backend link if present */}
                    {activeProject.githubBackend && (
                      <a
                        href={activeProject.githubBackend}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center justify-center gap-2 px-4.5 py-2.5 rounded-full text-xs font-medium active:scale-95 transition-all duration-300 group ${
                          isDark
                            ? 'bg-neutral-900/80 text-neutral-200 border border-neutral-700 hover:bg-white hover:text-black hover:border-white hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]'
                            : 'bg-white/85 text-slate-800 border border-slate-200/90 shadow-[0_4px_16px_-2px_rgba(15,23,42,0.05)] hover:bg-white hover:border-slate-300 hover:text-slate-950 hover:shadow-[0_8px_24px_rgba(15,23,42,0.1)]'
                        }`}
                        aria-label={`${activeProject.title} Backend API repository (opens in new tab)`}
                      >
                        <GithubIcon className="w-3.5 h-3.5 transition-colors duration-300" />
                        <span>Backend API</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Project Showcase Image with multi-shot controls */}
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <ProjectImage
                    project={activeProject}
                    isDark={isDark}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Pagination Dots & Metrics Bar */}
        <div className="mt-8 sm:mt-12 flex flex-col xs:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {PROJECTS_DATA.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => paginate(idx)}
                className={`h-2 transition-all duration-300 rounded-full cursor-pointer outline-none ${
                  activeProjectIndex === idx
                    ? isDark
                      ? 'w-10 bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]'
                      : 'w-10 bg-slate-900 shadow-[0_0_8px_rgba(15,23,42,0.6)]'
                    : isDark
                    ? 'w-2.5 bg-neutral-700 hover:bg-neutral-500'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Jump to project slide ${p.number}`}
              />
            ))}
          </div>

          <div className={`text-xs font-mono tracking-wider ${isDark ? 'text-neutral-400' : 'text-slate-600'}`}>
            <span>{activeProject.featuredMetrics}</span>
          </div>
        </div>

        {/* "See More" Projects Callout Banner */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-white/10 dark:border-white/10 border-slate-200/80">
          <div
            className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6 ${
              isDark
                ? 'bg-neutral-900/40 border-neutral-800/80 hover:border-neutral-700 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.5)]'
                : 'bg-white/80 border-slate-200/90 hover:border-slate-300 backdrop-blur-xl shadow-[0_10px_30px_rgba(15,23,42,0.06)]'
            }`}
          >
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span
                  className={`text-[11px] font-mono uppercase tracking-widest ${
                    isDark ? 'text-neutral-400' : 'text-slate-500'
                  }`}
                >
                  Dedicated Projects Archive
                </span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-light tracking-tight">
                Want to explore the complete technical case studies?
              </h3>
              <p
                className={`text-xs sm:text-sm max-w-xl font-light ${
                  isDark ? 'text-neutral-400' : 'text-slate-600'
                }`}
              >
                Dive deep into full system architectures, role-based curation pipelines, Cloudinary CDN asset workflows, backend API repositories, and live production sandboxes.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate && onNavigate('/projects')}
              className={`shrink-0 inline-flex items-center gap-3 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer active:scale-95 group shadow-lg ${
                isDark
                  ? 'bg-white text-black hover:bg-neutral-200 shadow-[0_0_25px_rgba(255,255,255,0.4)]'
                  : 'bg-slate-900 text-white hover:bg-slate-800 shadow-[0_8px_20px_rgba(15,23,42,0.25)]'
              }`}
            >
              <span>See More Projects</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
