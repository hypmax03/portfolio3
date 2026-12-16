import React, { useEffect } from 'react'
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

function ProjectsPageCard({ project, shouldReduceMotion = false, delay = 0 }) {
  const previewSrc =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images[0].src
      : project.image

  const previewImg = previewSrc ? (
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
  ) : (
    <div className="w-full h-full flex items-center justify-center bg-[var(--surface-card)]">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted-soft)]">
        {project.status || 'IN DEVELOPMENT'}
      </span>
    </div>
  )

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.45,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card-pure)] p-5 transition-colors duration-300"
    >
      <div>
        {/* Static Project Screenshot */}
        <div className="relative w-full aspect-video rounded-md overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-card-pure)]">
          {project.live && !project.inProgress ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo of ${project.title}`}
              className="block w-full h-full focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:-outline-offset-2"
            >
              {previewImg}
            </a>
          ) : (
            <div className="w-full h-full">{previewImg}</div>
          )}
        </div>

        {/* Project Name */}
        <h2 className="mt-4 font-sans text-lg sm:text-xl font-semibold tracking-[-0.02em] leading-snug text-[var(--text-primary)]">
          {project.title}
        </h2>

        {/* Short Natural Description */}
        {project.description && (
          <p className="mt-2 font-sans text-xs sm:text-sm font-normal text-[var(--text-secondary)] leading-relaxed">
            {project.description}
          </p>
        )}

        {/* Existing Technology Stack */}
        {Array.isArray(project.technologies) && project.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] tracking-[0.02em] text-[var(--text-secondary)] border border-[var(--border-subtle)] rounded px-2 py-0.5"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Minimal Links */}
      <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-4 text-xs font-medium font-sans">
        {project.inProgress ? (
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted-soft)]">
            {project.status || 'IN DEVELOPMENT'}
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

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-4"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        )}

        {project.id === 'novox' && project.githubBackend && (
          <a
            href={project.githubBackend}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-[var(--text-primary)] focus-visible:outline-offset-4"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>Backend</span>
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function ProjectsPage() {
  const shouldReduceMotion = useReducedMotion()

  const displayedProjects = PROJECTS_DATA.filter(
    (project) =>
      project.id === 'elora-atelier' ||
      project.id === 'adukkala' ||
      project.id === 'expense-flow' ||
      project.id === 'novox' ||
      project.id === 'funiro' ||
      project.id === 'codyai'
  )

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <section
      aria-labelledby="projects-page-heading"
      className="relative w-full min-h-screen pt-24 md:pt-32 lg:pt-36 pb-14 md:pb-24 bg-transparent text-[var(--text-primary)] overflow-x-clip selection:bg-[var(--text-primary)] selection:text-[var(--bg-canvas)]"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Ultra-Minimal Heading */}
        <div className="flex flex-col items-center text-center mb-7 md:mb-12 lg:mb-14">
          <motion.h1
            id="projects-page-heading"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="type-section-heading uppercase select-none text-[var(--text-primary)]"
          >
            PROJECTS.
          </motion.h1>
        </div>

        {/* Two-Column Desktop Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {displayedProjects.map((project, idx) => (
            <ProjectsPageCard
              key={project.id}
              project={project}
              shouldReduceMotion={Boolean(shouldReduceMotion)}
              delay={idx * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
