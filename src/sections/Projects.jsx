import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

import { PROJECTS_DATA, EXPENSE_MANAGER_FALLBACK } from '../data/projects'

const GithubIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
)

const LANDING_SUMMARIES = {
  'elora-atelier':
    'Curated high-fashion e-commerce marketplace with role-based catalog curation and persistent shopping bag.',
  adukkala:
    'Full-stack restaurant platform with QR table ordering, real-time Socket.IO tracking, POS operations, and Razorpay payments.',
  'expense-flow':
    'Expense management application with category analytics and real-time transaction sync.',
  novox:
    'Multi-role task management platform with drag-and-drop Kanban board, real-time updates, and role-based dashboards.',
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
        if (project.id === 'expense-flow' && e.currentTarget.src !== EXPENSE_MANAGER_FALLBACK) {
          e.currentTarget.src = EXPENSE_MANAGER_FALLBACK
        }
      }}
      className={`w-full h-full object-cover ${
        project.id === 'adukkala' ? 'object-center' : 'object-top'
      }`}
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
      className="h-full flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card-pure)] p-4 transition-colors duration-300"
    >
      <div>
        <div className="relative w-full aspect-video rounded-md overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-card-pure)]">
          {project.inProgress || !project.live ? (
            <div className="w-full h-full">{previewImg}</div>
          ) : (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo of ${project.title}`}
              className="block w-full h-full focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:-outline-offset-2"
            >
              {previewImg}
            </a>
          )}
        </div>

        <h3 className="mt-3.5 font-sans text-[clamp(1.05rem,1.35vw,1.2rem)] font-semibold tracking-[-0.015em] leading-snug text-[var(--text-primary)]">
          {project.title}
        </h3>
        <p className="mt-1.5 font-sans text-xs sm:text-sm font-normal text-[var(--text-secondary)] leading-relaxed">
          {summary}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium font-sans">
        {project.inProgress ? (
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted-soft)]">
            In Progress
          </span>
        ) : project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors duration-200 focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-4"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        ) : null}

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-4"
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
  const visibleProjects = PROJECTS_DATA.filter(
    (project) =>
      project.id === 'elora-atelier' ||
      project.id === 'adukkala' ||
      project.id === 'expense-flow' ||
      project.id === 'novox'
  )

  return (
    <section
      id="projects"
      className="relative w-full py-8 md:py-16 lg:py-20 bg-transparent text-[var(--text-primary)] overflow-x-clip selection:bg-[var(--text-primary)] selection:text-[var(--bg-canvas)]"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Heading (matching WHAT I DO) */}
        <div className="flex flex-col items-center text-center mb-5 md:mb-8 lg:mb-10">
          <motion.h2
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="type-section-heading uppercase select-none text-[var(--text-primary)]"
          >
            PROJECTS
          </motion.h2>
        </div>

        {/* Compact Two-Column Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 lg:gap-6 items-stretch">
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
          <div className="mt-6 md:mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-1 py-2 px-3 md:py-0 md:px-0 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 cursor-pointer focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-4"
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
