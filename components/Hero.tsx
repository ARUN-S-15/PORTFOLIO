'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { LuArrowRight, LuDownload, LuSparkles } from 'react-icons/lu'
import { HERO_COPY, HERO_ROLES, SITE_CONFIG } from '@/data/portfolio'
import NeuralOrbitalVisual from './NeuralOrbitalVisual'
import styles from './Hero.module.css'

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.topRow}>
            <span className={styles.availabilityPill}>
              <span className={styles.pulseDot} aria-hidden="true" />
              {SITE_CONFIG.availability}
            </span>
          </div>

          <div className={styles.identityLine}>
            <span className={styles.nameBadge}>{SITE_CONFIG.name}</span>
            <span className={styles.separator} aria-hidden="true">/</span>
            <div className={styles.roleRotator} aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_ROLES[roleIndex]}
                  className={styles.animatedRole}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <LuSparkles className={styles.roleIcon} />
                  {HERO_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <h1 className={styles.heading}>
            Building <span className={styles.gradientText}>Intelligent Systems</span> with AI.
          </h1>

          <p className={styles.intro}>{HERO_COPY.intro}</p>

          <div className={styles.ctaGroup}>
            <a href="#projects" className={styles.primaryBtn}>
              <span>Explore My Projects</span>
              <LuArrowRight className={styles.btnArrow} />
            </a>

            <a
              href={SITE_CONFIG.resumePath}
              download={SITE_CONFIG.resumeDownloadName}
              className={styles.secondaryBtn}
            >
              <LuDownload />
              <span>Download Resume</span>
            </a>
          </div>

          <div className={styles.secondaryLinks} aria-label="Developer profiles">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.profileLink}
            >
              <FaGithub />
              <span>GitHub</span>
            </a>
            <span className={styles.linkDivider} aria-hidden="true">|</span>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.profileLink}
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
            <span className={styles.linkDivider} aria-hidden="true">|</span>
            <a
              href={SITE_CONFIG.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.profileLink}
            >
              <SiLeetcode />
              <span>LeetCode</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className={styles.visualCol}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <NeuralOrbitalVisual />
        </motion.div>
      </div>
    </section>
  )
}
