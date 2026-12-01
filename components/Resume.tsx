'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { LuDownload, LuEye, LuFileText, LuX } from 'react-icons/lu'
import { SITE_CONFIG } from '@/data/portfolio'
import styles from './Resume.module.css'

export default function Resume() {
  const [modalOpen, setModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!modalOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalOpen])

  return (
    <section id="resume" className={styles.section}>
      <div className="container">
        <motion.div
          className={styles.banner}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.glow} aria-hidden="true" />

          <div className={styles.content}>
            <span className={styles.eyebrow}>
              <LuFileText />
              <span>CURRICULUM VITAE</span>
            </span>
            <h2 className={styles.heading}>Interested in working together?</h2>
            <p className={styles.description}>
              I&apos;m actively exploring opportunities to contribute to AI and Machine Learning engineering teams, build intelligent applications, and solve meaningful technical problems.
            </p>
          </div>

          <div className={styles.actions}>
            <a
              href={SITE_CONFIG.resumePath}
              download={SITE_CONFIG.resumeDownloadName}
              className={styles.primaryBtn}
            >
              <LuDownload />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={styles.secondaryBtn}
            >
              <LuEye />
              <span>View Resume</span>
            </button>

            <div className={styles.socialRow}>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
              >
                <FaLinkedin />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
              >
                <FaGithub />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                className={styles.modalBackdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setModalOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label="Resume PDF Preview"
              >
                <motion.div
                  className={styles.modalDialog}
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 14 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className={styles.modalHeader}>
                    <span className={styles.modalTitle}>Arun_S_Resume.pdf</span>
                    <div className={styles.modalHeaderActions}>
                      <a
                        href={SITE_CONFIG.resumePath}
                        download={SITE_CONFIG.resumeDownloadName}
                        className={styles.modalDownload}
                      >
                        <LuDownload />
                        <span>Download</span>
                      </a>
                      <button
                        type="button"
                        className={styles.closeBtn}
                        onClick={() => setModalOpen(false)}
                        aria-label="Close resume preview"
                      >
                        <LuX />
                      </button>
                    </div>
                  </div>
                  <div className={styles.pdfFrameWrap}>
                    <iframe
                      src={SITE_CONFIG.resumePath}
                      title="Arun S Resume PDF"
                      className={styles.pdfFrame}
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
