import React, { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { PROJECTS_DATA } from './Projects'
import expenseManager from '../assets/projects/expense-manager.jpg'

function ProjectRowCard({ project, shouldReduceMotion = false, delay = 0 }) {
  const previewSrc =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images[0].src
      : project.image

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
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.45,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="w-full rounded-lg border border-[#292929] bg-[#000000] p-4 sm:p-6"
    >
      {/* Large Clean Project Preview */}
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

      {/* Project Information */}
      <div className="mt-5 sm:mt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-baseline gap-3">
            {project.number && (
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A3A3A3]">
                {project.number}
              </span>
            )}
            <h2 className="font-sans text-lg sm:text-2xl font-semibold tracking-[-0.02em] leading-snug text-[#FFFFFF]">
              {project.title}
            </h2>
          </div>

          {project.inProgress && (
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#737373]">
              In Progress
            </span>
          )}
        </div>

        <p className="mt-2.5 max-w-2xl font-sans text-sm sm:text-base font-normal text-[#A3A3A3] leading-relaxed">
          {project.description}
        </p>

        {Array.isArray(project.technologies) && project.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] tracking-[0.02em] text-[#A3A3A3] border border-[#292929] rounded px-2.5 py-0.5"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium font-sans">
          {!project.inProgress && (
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
            className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors duration-200 focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-white focus-visible:outline-offset-4"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function ProjectsPage({ onNavigate }) {
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <section
      aria-labelledby="projects-page-heading"
      className="relative w-full min-h-screen pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-28 bg-transparent text-[#FFFFFF] overflow-x-clip selection:bg-[#FFFFFF] selection:text-[#000000]"
    >
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Navigation Back */}
        <div className="max-w-4xl mx-auto mb-8 sm:mb-10">
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-[#A3A3A3] hover:text-[#FFFFFF] transition-colors duration-200 cursor-pointer focus-visible:!outline focus-visible:!outline-1 focus-visible:!outline-white focus-visible:outline-offset-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Centered Prominent Heading */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <motion.h1
            id="projects-page-heading"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="type-section-heading uppercase select-none text-[#FFFFFF]"
          >
            PROJECTS
          </motion.h1>
        </div>

        {/* Single-Column Vertical Project Showcase (One Project Per Row) */}
        <div className="max-w-4xl mx-auto flex flex-col space-y-12 sm:space-y-16 lg:space-y-20">
          {PROJECTS_DATA.map((project, idx) => (
            <ProjectRowCard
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
