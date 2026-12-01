'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import {
  LuArrowRight,
  LuChevronDown,
  LuExternalLink,
  LuLayers,
  LuCheck,
  LuFolderGit2,
} from 'react-icons/lu'
import { PROJECTS, ProjectItem } from '@/data/portfolio'
import styles from './Projects.module.css'

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.article
      className={`${styles.card} ${styles[`accent_${project.accent}`]}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
    >
      <div className={styles.cardTop}>
        <div className={styles.metaRow}>
          <span className={styles.category}>{project.category}</span>
          {project.badge && <span className={styles.badge}>{project.badge}</span>}
        </div>

        <div className={styles.titleBlock}>
          <div>
            <h3 className={styles.title}>
              {project.title}
              <span className={styles.subtitleSep}> — </span>
              <span className={styles.subtitle}>{project.subtitle}</span>
            </h3>
          </div>

          <div className={styles.linkGroup}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.repoBtn}
                aria-label={`${project.title} GitHub`}
              >
                <FaGithub />
                <span>{project.githubLabel ?? 'GitHub'}</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.demoBtn}
                aria-label={`${project.title} Live Demo`}
              >
                <span>Live</span>
                <LuExternalLink />
              </a>
            )}
          </div>
        </div>

        <p className={styles.description}>{project.description}</p>

        <div className={styles.problemBox}>
          <span className={styles.problemLabel}>PROBLEM SOLVED</span>
          <p className={styles.problemText}>{project.problemSolved}</p>
        </div>
      </div>

      {/* System Architecture Pipeline */}
      <div className={styles.archSection}>
        <div className={styles.archHeader}>
          <LuLayers />
          <span>SYSTEM ARCHITECTURE PIPELINE</span>
        </div>

        <div className={styles.archPipeline}>
          {project.architecture.map((node, idx) => (
            <div key={node.stage} className={styles.archStepWrap}>
              <div className={styles.archNode}>
                <span className={styles.archStage}>{node.stage}</span>
                <strong className={styles.archLabel}>{node.label}</strong>
                <span className={styles.archDetail}>{node.detail}</span>
              </div>
              {idx < project.architecture.length - 1 && (
                <span className={styles.archArrow} aria-hidden="true">
                  <LuArrowRight />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Expandable Implementation Highlights */}
      <div className={styles.expandSection}>
        <button
          type="button"
          className={styles.expandBtn}
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          <span>{expanded ? 'Hide Implementation Highlights' : 'View Implementation Highlights'}</span>
          <LuChevronDown className={`${styles.chevron} ${expanded ? styles.chevronOpen : ''}`} />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              className={styles.highlightsList}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {project.highlights.map((item) => (
                <li key={item} className={styles.highlightItem}>
                  <LuCheck className={styles.checkIcon} />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* Tech Stack */}
      <div className={styles.stackRow}>
        {project.stack.map((tech) => (
          <span key={tech} className={styles.techChip}>
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false)

  const featuredProjects = PROJECTS.filter((p) => p.featured)
  const additionalProjects = PROJECTS.filter((p) => !p.featured)

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">03 / Featured Engineering</span>
          <h2 className="section-title">Production-Oriented AI Systems</h2>
          <p className="section-subtitle">
            Each project pairs AI models—RAG pipelines, LLM orchestration, and YOLOv8 computer vision—with structured backend architecture.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <AnimatePresence initial={false}>
          {showAll && (
            <motion.div
              className={styles.additionalWrap}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.additionalHeader}>
                <LuFolderGit2 />
                <span>Additional Repository Projects</span>
              </div>
              <div className={styles.additionalGrid}>
                {additionalProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {additionalProjects.length > 0 && (
          <div className={styles.toggleRow}>
            <button
              type="button"
              className={styles.viewAllBtn}
              onClick={() => setShowAll((prev) => !prev)}
            >
              <span>
                {showAll
                  ? 'Show Featured Projects Only'
                  : `View All Projects (+${additionalProjects.length} More)`}
              </span>
              <LuChevronDown className={`${styles.chevron} ${showAll ? styles.chevronOpen : ''}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
