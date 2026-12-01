'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { LuFileText, LuMenu, LuX } from 'react-icons/lu'
import { SITE_CONFIG } from '@/data/portfolio'
import styles from './Navbar.module.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      const scrollPos = window.scrollY + 140
      let current = 'home'
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= scrollPos) {
          current = item.id
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.brand} aria-label="Arun S Home">
          <span className={styles.brandMark}>AS</span>
          <span className={styles.brandText}>
            <strong>{SITE_CONFIG.name}</strong>
            <span>AI / ML Engineer</span>
          </span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <div className={styles.navPill}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className={styles.activeIndicator}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={styles.navLabel}>{item.label}</span>
                </a>
              )
            })}
          </div>
        </nav>

        <div className={styles.actions}>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconBtn}
            aria-label="GitHub Profile"
            title="GitHub (@ARUN-S-15)"
          >
            <FaGithub />
          </a>

          <a href="#resume" className={styles.resumeCta}>
            <LuFileText />
            <span>My Resume</span>
          </a>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.mobileDrawer}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className={styles.mobileNav} aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`${styles.mobileLink} ${
                    activeSection === item.id ? styles.mobileLinkActive : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className={styles.mobileDivider} />
              <div className={styles.mobileActions}>
                <a
                  href="#resume"
                  onClick={() => setMobileOpen(false)}
                  className={styles.mobileResumeBtn}
                >
                  <LuFileText />
                  <span>My Resume</span>
                </a>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mobileGithubBtn}
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
