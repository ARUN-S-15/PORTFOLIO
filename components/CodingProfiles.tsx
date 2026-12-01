'use client'

import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { LuArrowUpRight, LuCode, LuGitCommitHorizontal } from 'react-icons/lu'
import { SITE_CONFIG } from '@/data/portfolio'
import styles from './CodingProfiles.module.css'

export default function CodingProfiles() {
  return (
    <section id="coding" className={styles.section}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">05 / Problem Solving &amp; Code</span>
          <h2 className="section-title">Algorithmic Thinking &amp; Open Source</h2>
          <p className="section-subtitle">
            Consistent practice in Data Structures &amp; Algorithms alongside shipping real AI systems on GitHub.
          </p>
        </motion.div>

        <div className={styles.grid}>
          <motion.a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
          >
            <div className={styles.cardHeader}>
              <div className={styles.platform}>
                <span className={`${styles.iconBox} ${styles.githubIcon}`}>
                  <FaGithub />
                </span>
                <div>
                  <h3 className={styles.platformName}>GitHub</h3>
                  <span className={styles.handle}>@{SITE_CONFIG.githubUsername}</span>
                </div>
              </div>
              <span className={styles.arrow}>
                <LuArrowUpRight />
              </span>
            </div>

            <p className={styles.cardDesc}>
              Home to my AI Engineering repositories — RAG pipelines, YOLOv8 object detection &amp; counting, AI developer tooling, and FastAPI backends.
            </p>

            <div className={styles.tagRow}>
              <span className={styles.tag}>
                <LuGitCommitHorizontal />
                <span>AI &amp; Full-Stack Repositories</span>
              </span>
              <span className={styles.tag}>Python · FastAPI · PyTorch</span>
            </div>
          </motion.a>

          <motion.a
            href={SITE_CONFIG.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className={styles.cardHeader}>
              <div className={styles.platform}>
                <span className={`${styles.iconBox} ${styles.leetcodeIcon}`}>
                  <SiLeetcode />
                </span>
                <div>
                  <h3 className={styles.platformName}>LeetCode</h3>
                  <span className={styles.handle}>@{SITE_CONFIG.leetcodeUsername}</span>
                </div>
              </div>
              <span className={styles.arrow}>
                <LuArrowUpRight />
              </span>
            </div>

            <p className={styles.cardDesc}>
              Sharpening algorithmic problem-solving, recursion, graph traversal, dynamic programming, and time-space optimization in Python &amp; C.
            </p>

            <div className={styles.tagRow}>
              <span className={styles.tag}>
                <LuCode />
                <span>DSA &amp; Algorithmic Consistency</span>
              </span>
              <span className={styles.tag}>Arrays · Trees · Graphs · DP</span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
