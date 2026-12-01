'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  LuGraduationCap,
  LuBuilding2,
  LuCalendar,
  LuAward,
  LuMapPin,
  LuGitBranch,
  LuExternalLink,
  LuLayers,
  LuShieldCheck,
  LuServer,
} from 'react-icons/lu'
import { ABOUT_DATA } from '@/data/portfolio'
import styles from './About.module.css'

const INFO_ICONS = [
  LuGraduationCap,
  LuBuilding2,
  LuCalendar,
  LuAward,
  LuMapPin,
  LuGitBranch,
]

const PRINCIPLE_ICONS = [LuLayers, LuShieldCheck, LuServer]

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">01 / Profile</span>
          <h2 className="section-title">Engineering Intelligence End-to-End</h2>
          <p className="section-subtitle">
            Academic rigor in Artificial Intelligence paired with practical software systems engineering.
          </p>
        </motion.div>

        <div className={styles.layout}>
          {/* Left Column: Portrait + Engineering Principles */}
          <motion.div
            className={styles.leftCol}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
          >
            <div className={styles.portraitCard}>
              <div className={styles.portraitFrame}>
                <Image
                  src="/profile.png"
                  alt="Arun S — AI Engineer and Machine Learning Developer"
                  width={420}
                  height={440}
                  className={styles.portraitImg}
                />
                <div className={styles.portraitOverlay} />
                <div className={styles.portraitMeta}>
                  <span className={styles.portraitTag}>B.Tech AI &amp; Data Science</span>
                  <span className={styles.portraitSub}>Class of 2027 · India</span>
                </div>
              </div>
            </div>

            <div className={styles.principles}>
              {ABOUT_DATA.principles.map((item, idx) => {
                const Icon = PRINCIPLE_ICONS[idx] ?? LuLayers
                return (
                  <div key={item.title} className={styles.principleCard}>
                    <div className={styles.principleIcon}>
                      <Icon />
                    </div>
                    <div>
                      <h3 className={styles.principleTitle}>{item.title}</h3>
                      <p className={styles.principleDetail}>{item.detail}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Right Column: Story + Professional Info Panel */}
          <motion.div
            className={styles.rightCol}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className={styles.storyCard}>
              <div className={styles.storyLabel}>ENGINEERING NARRATIVE</div>
              {ABOUT_DATA.paragraphs.map((paragraph, i) => (
                <p key={i} className={styles.storyParagraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className={styles.infoPanel}>
              <div className={styles.infoHeader}>
                <span>ACADEMIC &amp; PROFILE METADATA</span>
                <span className={styles.infoStatus}>VERIFIED</span>
              </div>

              <div className={styles.infoGrid}>
                {ABOUT_DATA.infoPanel.map((item, idx) => {
                  const Icon = INFO_ICONS[idx] ?? LuAward
                  return (
                    <div key={item.label} className={styles.infoItem}>
                      <div className={styles.infoKey}>
                        <Icon className={styles.infoIcon} />
                        <span>{item.label}</span>
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.infoLink}
                        >
                          <span>{item.value}</span>
                          <LuExternalLink />
                        </a>
                      ) : (
                        <div className={styles.infoVal}>{item.value}</div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
