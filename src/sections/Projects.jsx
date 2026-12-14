import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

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
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
)

// Featured Projects Data preserved with real screenshots, descriptions, tech, and links
export const PROJECTS_DATA = [
  {
    number: '01',
    id: 'elora-atelier',
    title: 'ELORA Atelier',
    tagline: 'Editorial E-Commerce & Scrapbook Marketplace',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Cloud',
    status: 'Live Production',
    accent: '#C7F36B',
    secondaryAccent: '#FF5C9A',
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
    accent: '#8B6BFF',
    secondaryAccent: '#C7F36B',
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
    accent: '#E94ACB',
    secondaryAccent: '#FF5C9A',
    description:
      'An AI-powered world-building experience designed to generate and organize creative ideas, procedural continent maps, and interconnected lore nodes into an immersive digital environment. Currently under active development.',
    technologies: ['React', 'Next.js', 'Node.js', 'AI APIs', 'Tailwind CSS', 'Canvas API'],
    image: worldforgeAi,
    images: [{ src: worldforgeAi, label: 'Studio' }],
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

const LANDING_SUMMARIES = {
  'elora-atelier':
    'Curated high-fashion e-commerce marketplace with role-based catalog curation and persistent shopping bag.',
  'expense-flow':
    'Expense management application with category analytics and real-time transaction sync.',
  'worldforge-ai':
    'AI-powered worldbuilding studio for procedural continent maps and interconnected lore.',
}

function LandingProjectCard({ project, shouldReduceMotion = false, delay = 0 }) {
  const previewSrc =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images[0].src
      : project.image
  const summary = LANDING_SUMMARIES[project.id] || project.description

  const previewImg = (
    <img
      src={previewSrc}
      alt={`Preview of ${project.title}`}
      onError={(e) => {
        if (project.id === 'expense-flow' && e.currentTarget.src !== expenseManager) {
          e.currentTarget.src = expenseManager
        }
      }}
      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/media:scale-[1.03]"
    />
  )

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.45,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full flex flex-col justify-between rounded-lg border border-[#292929] bg-[#000000] p-4"
    >
      <div>
        <div className="group/media relative w-full aspect-video rounded-md overflow-hidden border border-[#292929] bg-[#000000]">
          {project.inProgress ? (
            <div className="w-full h-full">{previewImg}</div>
          ) : (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open live demo of ${project.title}`}
              className="block w-full h-full focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-white focus-visible:-outline-offset-2"
            >
              {previewImg}
            </a>
          )}
        </div>

        <h3 className="mt-3.5 font-sans text-[clamp(1.05rem,1.35vw,1.2rem)] font-semibold tracking-[-0.015em] leading-snug text-[#FFFFFF]">
          {project.title}
        </h3>
        <p className="mt-1.5 font-sans text-xs sm:text-sm font-normal text-[#A3A3A3] leading-relaxed">
          {summary}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium font-sans">
        {project.inProgress ? (
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#737373]">
            In Progress
          </span>
        ) : (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#FFFFFF] hover:text-[#A3A3A3] transition-colors duration-200 focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-white focus-visible:outline-offset-4"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors duration-200 focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-white focus-visible:outline-offset-4"
        >
          <GithubIcon className="w-3.5 h-3.5" />
          <span>GitHub</span>
        </a>
      </div>
    </motion.article>
  )
}

export default function Projects({ onNavigate }) {
  const shouldReduceMotion = useReducedMotion()
  const visibleProjects = PROJECTS_DATA.slice(0, 4)

  return (
    <section
      id="projects"
      className="relative w-full py-12 sm:py-16 lg:py-20 bg-transparent text-[#FFFFFF] overflow-x-clip selection:bg-[#FFFFFF] selection:text-[#000000]"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Heading (matching WHAT I DO) */}
        <div className="flex flex-col items-center text-center mb-7 sm:mb-8 lg:mb-10">
          <motion.h2
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="type-section-heading uppercase select-none text-[#FFFFFF]"
          >
            PROJECTS
          </motion.h2>
        </div>

        {/* Compact Two-Column Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {visibleProjects.map((project, idx) => (
            <LandingProjectCard
              key={project.id}
              project={project}
              shouldReduceMotion={Boolean(shouldReduceMotion)}
              delay={idx * 0.05}
            />
          ))}
        </div>

        {onNavigate && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors duration-200 cursor-pointer focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-white focus-visible:outline-offset-4"
            >
              <span>View All Projects</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
